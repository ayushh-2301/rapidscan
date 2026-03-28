import Link from 'next/link';
import './home.css';

export default function Home() {
    return (
        <main className="home-container">
            <Link href="/about" className="about-link">
                About Us
            </Link>

            <div className="home-content">
                <h1 className="home-title title">Attendance System</h1>
                <p className="home-subtitle">
                    Secure, Fast, and Dynamic QR Attendance
                </p>
            </div>

            <div className="portal-cards">
                <Link href="/student/login" className="portal-card card">
                    <div className="portal-icon">🎓</div>
                    <h2>Student</h2>
                    <p>Login to mark attendance</p>
                    <span className="btn btn-primary">Enter Portal</span>
                </Link>

                <Link href="/teacher/login" className="portal-card card">
                    <div className="portal-icon">👨‍🏫</div>
                    <h2>Teacher</h2>
                    <p>Manage classes & attendance</p>
                    <span className="btn btn-primary">Enter Portal</span>
                </Link>
            </div>

            <footer className="home-footer">
                © 2025 Rapid Scan. All rights reserved.
            </footer>
        </main>
    );
}
