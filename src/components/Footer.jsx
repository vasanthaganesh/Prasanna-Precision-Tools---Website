import { motion } from 'framer-motion';

const Footer = () => {
    return (
        <footer id="contact" className="footer-section">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <h2 className="footer-logo">PPT</h2>
                        <p>Precision Tooling Solutions for a Global Market.</p>
                    </div>

                    <div className="footer-contact">
                        <h3>Contact Us</h3>
                        <div className="contact-details">
                            <div className="contact-row">
                                <span className="icon">📍</span>
                                <div>
                                    <p><strong>Pondicherry Factory</strong></p>
                                    <p>No. 123, Industrial Estate, Pondicherry - 605009</p>
                                </div>
                            </div>
                            <div className="contact-row">
                                <span className="icon">📍</span>
                                <div>
                                    <p><strong>Chennai Office</strong></p>
                                    <p>No. 45, Ambattur Industrial Estate, Chennai - 600058</p>
                                </div>
                            </div>
                            <div className="contact-row">
                                <span className="icon">📞</span>
                                <p>+91 98765 43210 / +91 98765 43211</p>
                            </div>
                            <div className="contact-row">
                                <span className="icon">✉️</span>
                                <p>info@prasannatools.com</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Prasanna Precision Tools. All Rights Reserved.</p>
                    <div className="footer-links">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
