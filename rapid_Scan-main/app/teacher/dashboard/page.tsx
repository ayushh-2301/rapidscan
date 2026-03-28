'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface ClassItem {
    id: string;
    name: string;
    _count: { students: number };
}

export default function TeacherDashboard() {
    const [classes, setClasses] = useState<ClassItem[]>([]);
    const [instructorId, setInstructorId] = useState('');
    const [showCreate, setShowCreate] = useState(false);
    const [newClassName, setNewClassName] = useState('');
    const [file, setFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const id = localStorage.getItem('instructorId');
        if (!id) {
            router.push('/teacher/login');
            return;
        }
        setInstructorId(id);
        fetchClasses(id);
    }, [router]);

    const fetchClasses = async (id: string) => {
        try {
            const res = await fetch(`/api/classes?instructorId=${id}`);
            const data = await res.json();
            if (data.classes) {
                setClasses(data.classes);
            }
        } catch (err) {
            console.error('Failed to fetch classes');
        }
    };

    const handleCreateClass = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!file || !newClassName) return;

        setLoading(true);
        const formData = new FormData();
        formData.append('name', newClassName);
        formData.append('instructorId', instructorId);
        formData.append('file', file);

        try {
            const res = await fetch('/api/classes', {
                method: 'POST',
                body: formData,
            });

            if (res.ok) {
                setShowCreate(false);
                setNewClassName('');
                setFile(null);
                fetchClasses(instructorId);
            } else {
                alert('Failed to create class');
            }
        } catch (err) {
            alert('Error creating class');
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteClass = async (id: string) => {
        if (!confirm('Are you sure you want to delete this class?')) return;

        try {
            const res = await fetch(`/api/classes/${id}`, {
                method: 'DELETE',
            });
            if (res.ok) {
                fetchClasses(instructorId);
            } else {
                alert('Failed to delete class');
            }
        } catch (err) {
            alert('Error deleting class');
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('instructorId');
        router.push('/teacher/login');
    };

    const CARD_COLORS = [
        '#dbeafe', // Light Blue
        '#dcfce7', // Light Green
        '#fef9c3', // Light Yellow
        '#fee2e2', // Light Red
        '#f3e8ff', // Light Purple
        '#ffedd5', // Light Orange
        '#e0f2fe', // Sky Blue
        '#fce7f3', // Pink
    ];

    return (
        <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 className="title" style={{ margin: 0 }}>Dashboard</h1>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="btn btn-primary" onClick={() => setShowCreate(!showCreate)}>
                        {showCreate ? 'Cancel' : 'Create Class'}
                    </button>
                    <button className="btn btn-danger" onClick={handleLogout} style={{ backgroundColor: '#ef4444', color: 'white' }}>
                        Logout
                    </button>
                </div>
            </div>

            {showCreate && (
                <div className="card" style={{ marginBottom: '2rem' }}>
                    <h2 style={{ marginTop: 0 }}>Create New Class</h2>
                    <form onSubmit={handleCreateClass}>
                        <div className="input-group">
                            <label className="input-label">Class Name</label>
                            <input
                                type="text"
                                className="input-field"
                                value={newClassName}
                                onChange={(e) => setNewClassName(e.target.value)}
                                required
                            />
                        </div>
                        <div className="input-group">
                            <label className="input-label">Student List (Excel)</label>
                            <input
                                type="file"
                                className="input-field"
                                accept=".xlsx, .xls"
                                onChange={(e) => setFile(e.target.files?.[0] || null)}
                                required
                            />
                            <small style={{ color: '#ef4444', fontWeight: 500 }}>⚠️ Headers must be exact. "REGISTRATION" and "NAME".</small>

                            <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#f0f9ff', borderRadius: '8px', border: '1px solid #bae6fd' }}>
                                <h4 style={{ margin: '0 0 0.5rem 0', color: '#0369a1' }}>📄 Excel Upload Guide</h4>
                                <p style={{ fontSize: '0.9rem', color: '#0c4a6e', marginBottom: '0.5rem' }}>
                                    Your Excel file <strong>MUST</strong> have exactly these headers in the first row:
                                </p>
                                <table style={{
                                    width: '100%',
                                    borderCollapse: 'collapse',
                                    fontSize: '0.9rem',
                                    backgroundColor: 'white',
                                    border: '1px solid #cbd5e1'
                                }}>
                                    <thead>
                                        <tr style={{ backgroundColor: '#f1f5f9' }}>
                                            <th style={{
                                                padding: '0.5rem',
                                                textAlign: 'center',
                                                color: '#64748b',
                                                border: '1px solid #cbd5e1',
                                                fontWeight: 600,
                                                width: '40px'
                                            }}></th>
                                            <th style={{
                                                padding: '0.5rem',
                                                textAlign: 'center',
                                                color: '#64748b',
                                                border: '1px solid #cbd5e1',
                                                fontWeight: 600
                                            }}>A</th>
                                            <th style={{
                                                padding: '0.5rem',
                                                textAlign: 'center',
                                                color: '#64748b',
                                                border: '1px solid #cbd5e1',
                                                fontWeight: 600
                                            }}>B</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td style={{
                                                padding: '0.5rem',
                                                textAlign: 'center',
                                                backgroundColor: '#f1f5f9',
                                                color: '#64748b',
                                                border: '1px solid #cbd5e1',
                                                fontWeight: 600
                                            }}>1</td>
                                            <td style={{
                                                padding: '0.5rem',
                                                fontWeight: 'bold',
                                                border: '1px solid #cbd5e1'
                                            }}>REGISTRATION</td>
                                            <td style={{
                                                padding: '0.5rem',
                                                fontWeight: 'bold',
                                                border: '1px solid #cbd5e1'
                                            }}>NAME</td>
                                        </tr>
                                        <tr>
                                            <td style={{
                                                padding: '0.5rem',
                                                textAlign: 'center',
                                                backgroundColor: '#f1f5f9',
                                                color: '#64748b',
                                                border: '1px solid #cbd5e1',
                                                fontWeight: 600
                                            }}>2</td>
                                            <td style={{
                                                padding: '0.5rem',
                                                color: '#64748b',
                                                border: '1px solid #cbd5e1'
                                            }}>REG001</td>
                                            <td style={{
                                                padding: '0.5rem',
                                                color: '#64748b',
                                                border: '1px solid #cbd5e1'
                                            }}>student_1</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        <button type="submit" className="btn btn-primary" disabled={loading}>
                            {loading ? 'Creating...' : 'Upload & Create'}
                        </button>
                    </form>
                </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {classes.map((cls, index) => (
                    <div key={cls.id} className="card" style={{
                        backgroundColor: CARD_COLORS[index % CARD_COLORS.length],
                        border: 'none'
                    }}>
                        <h3 style={{ marginTop: 0, color: '#1e293b' }}>{cls.name}</h3>
                        <p style={{ color: '#475569' }}>Students: {cls._count.students}</p>
                        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                            <Link href={`/teacher/class/${cls.id}`} className="btn btn-primary" style={{ flex: 1, textAlign: 'center' }}>
                                View
                            </Link>
                            <button
                                className="btn btn-danger"
                                onClick={() => handleDeleteClass(cls.id)}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
