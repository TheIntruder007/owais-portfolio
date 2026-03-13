import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <p>&copy; {new Date().getFullYear()} Owais Aminbhavi. All rights reserved.</p>
                <div className="social-links">
                    <a href="#">Instagram</a>
                    <a href="#">YouTube</a>
                    <a href="#">LinkedIn</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
