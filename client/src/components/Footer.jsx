import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <h3>🌍 SDG Events</h3>
                        <p>Connecting communities with the United Nations Sustainable Development Goals through meaningful events and actions.</p>
                    </div>
                    <div className="footer-links">
                        <h4>Quick Links</h4>
                        <a href="/goals">SDG Goals</a>
                        <a href="/events">Browse Events</a>
                        <a href="/dashboard">Dashboard</a>
                    </div>
                    <div className="footer-links">
                        <h4>Resources</h4>
                        <a href="https://sdgs.un.org/goals" target="_blank" rel="noopener noreferrer">UN SDG Website</a>
                        <a href="https://www.globalgoals.org/" target="_blank" rel="noopener noreferrer">Global Goals</a>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} SDG Events — Robert Gordon University School Project</p>
                    <p className="footer-attribution">Built with React, Express.js, MongoDB & Node.js</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
