'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Html5QrcodeScanner } from 'html5-qrcode';

export default function StudentScanner() {
    const [studentName, setStudentName] = useState('');
    const [scanResult, setScanResult] = useState<{ success: boolean; message: string } | null>(null);
    const scannerRef = useRef<Html5QrcodeScanner | null>(null);
    const router = useRouter();

    useEffect(() => {
        const name = localStorage.getItem('studentName');
        const id = localStorage.getItem('studentId');

        if (!id) {
            router.push('/student/login');
            return;
        }
        setStudentName(name || 'Student');

        // Initialize Scanner
        const timer = setTimeout(() => {
            if (!scannerRef.current) {
                const scanner = new Html5QrcodeScanner(
                    "reader",
                    { fps: 10, qrbox: { width: 250, height: 250 } },
          /* verbose= */ false
                );

                scanner.render(onScanSuccess, onScanFailure);
                scannerRef.current = scanner;
            }
        }, 100);

        return () => {
            clearTimeout(timer);
            if (scannerRef.current) {
                scannerRef.current.clear().catch(error => console.error("Failed to clear scanner", error));
            }
        };
    }, [router]);

    const onScanSuccess = async (decodedText: string, decodedResult: any) => {
        // Stop scanning temporarily
        if (scannerRef.current) {
            scannerRef.current.pause(true);
        }

        const studentId = localStorage.getItem('studentId');

        try {
            const res = await fetch('/api/attendance/mark', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ studentId, token: decodedText }),
            });

            const data = await res.json();

            if (res.ok) {
                // Show success message permanently (until manual reset)
                setScanResult({ success: true, message: `Attendance Marked Successfully!` });
                // Scanner remains paused
            } else {
                setScanResult({ success: false, message: data.error || 'Failed to mark attendance' });
                // Resume scanning after error
                setTimeout(() => {
                    if (scannerRef.current) scannerRef.current.resume();
                    setScanResult(null);
                }, 4000);
            }
        } catch (err) {
            setScanResult({ success: false, message: 'Network error' });
            setTimeout(() => {
                if (scannerRef.current) scannerRef.current.resume();
                setScanResult(null);
            }, 3000);
        }
    };

    const onScanFailure = (error: any) => {
        // handle scan failure, usually better to ignore and keep scanning.
    };

    return (
        <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h1 className="title">Welcome, {studentName}</h1>

            <div className="card" style={{ width: '100%', maxWidth: '500px', textAlign: 'center' }}>
                {scanResult ? (
                    <div style={{
                        padding: '2rem',
                        backgroundColor: scanResult.success ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                        color: scanResult.success ? '#10b981' : '#ef4444',
                        borderRadius: '12px',
                        marginBottom: '1rem'
                    }}>
                        <h2>{scanResult.success ? '✓ Success!' : '✗ Error'}</h2>
                        <p style={{ fontSize: '1.1rem', marginTop: '1rem' }}>{scanResult.message}</p>
                        {scanResult.success && (
                            <div style={{ marginTop: '1.5rem', padding: '1rem', backgroundColor: 'rgba(16, 185, 129, 0.2)', borderRadius: '8px' }}>
                                <p style={{ margin: 0, fontSize: '0.9rem' }}>
                                    ✨ You are marked present
                                </p>
                            </div>
                        )}

                    </div>
                ) : (
                    <>
                        <h2 style={{ marginBottom: '1rem' }}>Scan QR Code</h2>
                        <div id="reader" style={{ width: '100%' }}></div>
                    </>
                )}
            </div>
        </div>
    );
}
