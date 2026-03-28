'use client';

import { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

interface Student {
    id: string;
    regNo: string;
    name: string;
}

interface ClassData {
    id: string;
    name: string;
    students: Student[];
}

interface AttendanceRecord {
    id: string;
    date: string;
    student: Student;
}

export default function ClassView() {
    const params = useParams();
    const id = params.id as string;
    const [classData, setClassData] = useState<ClassData | null>(null);
    const [isTakingAttendance, setIsTakingAttendance] = useState(false);
    const [qrValue, setQrValue] = useState('');
    const [timeLeft, setTimeLeft] = useState(5);
    const [showAttendance, setShowAttendance] = useState(false);
    const [attendanceList, setAttendanceList] = useState<AttendanceRecord[]>([]);
    const [showAbsent, setShowAbsent] = useState(false);
    const [absentStudents, setAbsentStudents] = useState<Student[]>([]);

    useEffect(() => {
        if (id) fetchClass(id);
    }, [id]);

    useEffect(() => {
        let interval: NodeJS.Timeout;
        let timer: NodeJS.Timeout;

        if (isTakingAttendance) {
            // Initial QR
            updateQR();

            // Update QR every 5 seconds
            interval = setInterval(() => {
                updateQR();
                setTimeLeft(5);
            }, 5000);

            // Countdown timer for UI
            timer = setInterval(() => {
                setTimeLeft((prev) => (prev > 0 ? prev - 1 : 5));
            }, 1000);
        }

        return () => {
            clearInterval(interval);
            clearInterval(timer);
        };
    }, [isTakingAttendance, id]);

    const updateQR = () => {
        const timestamp = Date.now();
        const token = `${id}:${timestamp}`;
        setQrValue(token);
    };

    const fetchClass = async (classId: string) => {
        try {
            const res = await fetch(`/api/classes/${classId}`);
            const data = await res.json();
            if (data.class) {
                setClassData(data.class);
            }
        } catch (err) {
            console.error('Failed to fetch class');
        }
    };

    const fetchAttendance = async () => {
        try {
            const res = await fetch(`/api/attendance?classId=${id}`);
            const data = await res.json();
            if (data.attendances) {
                setAttendanceList(data.attendances);
                setShowAttendance(true);
            }
        } catch (err) {
            console.error('Failed to fetch attendance');
        }
    };

    const fetchAbsentStudents = async () => {
        try {
            // First get all students
            const classRes = await fetch(`/api/classes/${id}`);
            const classData = await classRes.json();

            // Then get today's attendance
            const attRes = await fetch(`/api/attendance?classId=${id}`);
            const attData = await attRes.json();

            if (classData.class && attData.attendances) {
                const allStudents = classData.class.students;
                const today = new Date().toDateString();

                // Get student IDs who marked attendance today
                const presentStudentIds = attData.attendances
                    .filter((record: AttendanceRecord) => {
                        const recordDate = new Date(record.date).toDateString();
                        return recordDate === today;
                    })
                    .map((record: AttendanceRecord) => record.student.id);

                // Filter out students who are present
                const absent = allStudents.filter(
                    (student: Student) => !presentStudentIds.includes(student.id)
                );

                setAbsentStudents(absent);
                setShowAbsent(true);
            }
        } catch (err) {
            console.error('Failed to fetch absent students');
        }
    };

    const handleExport = () => {
        window.location.href = `/api/attendance/export?classId=${id}`;
    };

    const handleClearAttendance = async () => {
        if (confirm('Are you sure you want to clear ALL attendance records for this class? This action cannot be undone.')) {
            try {
                const res = await fetch(`/api/attendance?classId=${id}`, {
                    method: 'DELETE',
                });
                if (res.ok) {
                    alert('Attendance cleared successfully');
                    setAttendanceList([]);
                    setShowAttendance(false);
                } else {
                    alert('Failed to clear attendance');
                }
            } catch (err) {
                console.error('Failed to clear attendance');
            }
        }
    };

    if (!classData) return <div className="container">Loading...</div>;

    const handleStopAttendance = async () => {
        // 1. Stop taking attendance (Update UI immediately)
        setIsTakingAttendance(false);

        // 2. Auto-Unlock: Remove 20-minute block for all students
        // IMPORTANT: Do this BEFORE export/navigation to ensure the request completes
        try {
            await fetch('/api/attendance/unlock', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ classId: id }),
            });
            // Optional: Alert user (or we can just let it happen silently)
            // alert('Attendance stopped and devices unlocked.');
        } catch (err) {
            console.error('Failed to unlock class', err);
        }

        // 3. Auto-Export: Download CSV (Last, as it might behave like navigation)
        handleExport();
    };

    return (
        <div className="container">
            <Link href="/teacher/dashboard" style={{ color: 'var(--accent-color)', marginBottom: '1rem', display: 'inline-block' }}>
                &larr; Back to Dashboard
            </Link>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 className="title" style={{ margin: 0 }}>{classData.name}</h1>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button
                        className={`btn ${isTakingAttendance ? 'btn-danger' : 'btn-primary'}`}
                        onClick={isTakingAttendance ? handleStopAttendance : () => setIsTakingAttendance(true)}
                    >
                        {isTakingAttendance ? 'Stop Attendance' : 'Take Attendance'}
                    </button>
                    <button className="btn" style={{ backgroundColor: 'rgb(250, 245, 93)', color: 'black' }} onClick={fetchAttendance}>
                        View Attendance
                    </button>
                    <button className="btn" style={{ backgroundColor: '#f59e0b', color: 'white' }} onClick={fetchAbsentStudents}>
                        View Absent
                    </button>
                    <button className="btn" style={{ backgroundColor: '#10b981', color: 'white' }} onClick={handleExport}>
                        Export CSV
                    </button>
                    <button className="btn btn-danger" onClick={handleClearAttendance}>
                        Clear Attendance
                    </button>
                </div>
            </div>

            {isTakingAttendance && (
                <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '2rem', padding: '3rem' }}>
                    <h2 style={{ marginBottom: '1rem' }}>Scan to Mark Attendance</h2>
                    <div style={{ background: 'white', padding: '1rem', borderRadius: '8px' }}>
                        <QRCodeSVG value={qrValue} size={256} />
                    </div>
                    <p style={{ marginTop: '1.5rem', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent-color)' }}>
                        Refreshing in {timeLeft}s
                    </p>
                </div>
            )}

            {showAttendance && (
                <div className="card" style={{ marginBottom: '2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <h2 style={{ margin: 0 }}>Attendance Log ({attendanceList.length})</h2>
                        <button className="btn" onClick={() => setShowAttendance(false)} style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Close</button>
                    </div>
                    <div style={{ overflowX: 'auto', maxHeight: '400px', overflowY: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid #334155' }}>
                                    <th style={{ padding: '1rem' }}>Reg No</th>
                                    <th style={{ padding: '1rem' }}>Name</th>
                                    <th style={{ padding: '1rem' }}>Date</th>
                                    <th style={{ padding: '1rem' }}>Time</th>
                                </tr>
                            </thead>
                            <tbody>
                                {attendanceList.map((record) => (
                                    <tr key={record.id} style={{ borderBottom: '1px solid #1e293b' }}>
                                        <td style={{ padding: '1rem' }}>{record.student.regNo}</td>
                                        <td style={{ padding: '1rem' }}>{record.student.name}</td>
                                        <td style={{ padding: '1rem' }}>{new Date(record.date).toLocaleDateString()}</td>
                                        <td style={{ padding: '1rem' }}>{new Date(record.date).toLocaleTimeString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {showAbsent && (
                <div className="card" style={{ marginBottom: '2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <h2 style={{ margin: 0 }}>Absent Students Today ({absentStudents.length})</h2>
                        <button className="btn" onClick={() => setShowAbsent(false)} style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Close</button>
                    </div>
                    {absentStudents.length === 0 ? (
                        <div style={{ padding: '2rem', textAlign: 'center', color: '#10b981' }}>
                            <p style={{ fontSize: '1.2rem', margin: 0 }}>🎉 All students are present!</p>
                        </div>
                    ) : (
                        <div style={{ overflowX: 'auto', maxHeight: '400px', overflowY: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid #334155' }}>
                                        <th style={{ padding: '1rem' }}>Reg No</th>
                                        <th style={{ padding: '1rem' }}>Name</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {absentStudents.map((student) => (
                                        <tr key={student.id} style={{ borderBottom: '1px solid #1e293b' }}>
                                            <td style={{ padding: '1rem' }}>{student.regNo}</td>
                                            <td style={{ padding: '1rem' }}>{student.name}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            )}

            <div className="card">
                <h2>Enrolled Students ({classData.students.length})</h2>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid #334155' }}>
                                <th style={{ padding: '1rem' }}>Reg No</th>
                                <th style={{ padding: '1rem' }}>Name</th>
                            </tr>
                        </thead>
                        <tbody>
                            {classData.students.map((student) => (
                                <tr key={student.id} style={{ borderBottom: '1px solid #1e293b' }}>
                                    <td style={{ padding: '1rem' }}>{student.regNo}</td>
                                    <td style={{ padding: '1rem' }}>{student.name}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
