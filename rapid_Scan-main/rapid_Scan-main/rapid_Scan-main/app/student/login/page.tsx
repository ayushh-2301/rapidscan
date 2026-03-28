'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function StudentLogin() {
    const [regNo, setRegNo] = useState('');
    const [error, setError] = useState('');
    const [isBlocked, setIsBlocked] = useState(false);
    const [remainingTime, setRemainingTime] = useState(0);
    const router = useRouter();

    useEffect(() => {
        const checkBlock = () => {
            const token = localStorage.getItem('attendanceToken');
            if (token) {
                const timestamp = parseInt(token);
                const now = Date.now();
                const diff = now - timestamp;
                const twentyMinutes = 20 * 60 * 1000;

                if (diff < twentyMinutes) {
                    setIsBlocked(true);
                    setRemainingTime(Math.ceil((twentyMinutes - diff) / 1000));
                } else {
                    setIsBlocked(false);
                    localStorage.removeItem('attendanceToken');
                }
            }
        };

        checkBlock();
        const interval = setInterval(checkBlock, 1000);
        return () => clearInterval(interval);
    }, []);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        try {
            const res = await fetch('/api/student/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ regNo }),
            });

            const data = await res.json();

            if (res.ok) {
                localStorage.setItem('studentId', data.student.id);
                localStorage.setItem('studentName', data.student.name);
                router.push('/student/scan');
            } else {
                setError(data.error || 'Login failed');
            }
        } catch (err) {
            setError('An error occurred');
        }
    };

    if (isBlocked) {
        const minutes = Math.floor(remainingTime / 60);
        const seconds = remainingTime % 60;

        return (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
                <div className="card" style={{ width: '100%', maxWidth: '400px', textAlign: 'center' }}>
                    <h1 className="title" style={{ color: '#ef4444' }}>Device Blocked</h1>
                    <p style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>
                        Attendance was recently marked from this device.
                    </p>
                    <div style={{
                        padding: '1.5rem',
                        backgroundColor: 'rgba(239, 68, 68, 0.1)',
                        borderRadius: '12px',
                        marginBottom: '1.5rem'
                    }}>
                        <p style={{ fontSize: '0.9rem', color: '#ef4444', marginBottom: '0.5rem' }}>Try again in</p>
                        <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#ef4444', margin: 0, fontFamily: 'monospace' }}>
                            {minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}
                        </p>
                    </div>
                    <p style={{ fontSize: '0.9rem', color: '#94a3b8' }}>
                        Proxy prevention is active. Please use your own device.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
            <div className="card" style={{ width: '100%', maxWidth: '400px' }}>
                <h1 className="title" style={{ textAlign: 'center' }}>Student Login</h1>

                {error && (
                    <div style={{ padding: '0.75rem', backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', borderRadius: '8px', marginBottom: '1.5rem', textAlign: 'center' }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin}>
                    <div className="input-group">
                        <label className="input-label">Registration Number</label>
                        <input
                            type="text"
                            className="input-field"
                            value={regNo}
                            onChange={(e) => setRegNo(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                        Login & Scan
                    </button>
                </form>
            </div>
        </div>
    );
}
