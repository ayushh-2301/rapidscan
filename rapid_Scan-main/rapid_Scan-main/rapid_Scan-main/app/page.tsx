import Link from 'next/link';

export default function Home() {
    return (
        <main style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100vh',
            gap: '3rem',
        }}>
            <div style={{ textAlign: 'center' }}>
                <h1 className="title" style={{ fontSize: '4rem', marginBottom: '1rem' }}>Attendance System</h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>
                    Secure, Fast, and Dynamic QR Attendance
                </p>
            </div>

            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                <Link href="/student/login" className="card" style={{
                    textDecoration: 'none',
                    textAlign: 'center',
                    width: '250px',
                    transition: 'transform 0.2s',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '1rem'
                }}>
                    <div style={{ fontSize: '3rem' }}>🎓</div>
                    <h2 style={{ margin: 0 }}>Student</h2>
                    <p style={{ color: 'var(--text-secondary)' }}>Login to mark attendance</p>
                    <span className="btn btn-primary" style={{ width: '100%' }}>Enter Portal</span>
                </Link>

                <Link href="/teacher/login" className="card" style={{
                    textDecoration: 'none',
                    textAlign: 'center',
                    width: '250px',
                    transition: 'transform 0.2s',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '1rem'
                }}>
                    <div style={{ fontSize: '3rem' }}>👨‍🏫</div>
                    <h2 style={{ margin: 0 }}>Teacher</h2>
                    <p style={{ color: 'var(--text-secondary)' }}>Manage classes & attendance</p>
                    <span className="btn btn-primary" style={{ width: '100%' }}>Enter Portal</span>
                </Link>
            </div>
        </main>
    );
}
