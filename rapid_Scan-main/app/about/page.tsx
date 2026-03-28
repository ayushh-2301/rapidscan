import Link from 'next/link';
import './about.css';

export default function AboutUs() {
    return (
        <div className="about-container">
            <Link href="/" className="back-link">
                ← Back to Home
            </Link>

            <div className="about-content">
                <h1 className="about-title">About Us</h1>

                <p className="intro-text">
                    We are a student team working on Rapid Scan, focused on building a practical and impactful solution.
                </p>

                <section className="team-section">
                    <h2 className="section-title">Our Team</h2>
                    <div className="team-grid">
                        <div className="team-card">
                            <h3 className="member-name">Amrit Raj</h3>
                            <p className="member-reg">24BCE11093</p>
                        </div>
                        <div className="team-card">
                            <h3 className="member-name">Ayush Goyal</h3>
                            <p className="member-reg">24BCE10200</p>
                        </div>
                        <div className="team-card">
                            <h3 className="member-name">Tanmay Jha</h3>
                            <p className="member-reg">24BCE10565</p>
                        </div>
                    </div>
                </section>

                <section className="supervisor-section">
                    <h2 className="section-title">Under the Guidance of</h2>
                    <p className="supervisor-name">Dr. Anand Motwani</p>
                </section>

                <p className="simple-text">
                    Our goal is to develop a reliable and efficient solution through Rapid Scan,
                    focusing on accuracy, speed, and technical precision.
                </p>
            </div>
        </div>
    );
}
