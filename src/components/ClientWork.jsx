import React from 'react';
import { motion } from 'framer-motion';
import './ClientWork.css';

const ClientWork = () => {
    return (
        <section id="client-work" className="section-padding bg-darker">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="section-header center"
                >
                    <h2>Trusted By</h2>
                    <div className="separator"></div>
                </motion.div>

                <div className="clients-grid">
                    {/* Placeholder Logos */}
                    {[1, 2, 3, 4, 5, 6].map((client) => (
                        <div key={client} className="client-logo-box">
                            <span>Client {client}</span>
                        </div>
                    ))}
                </div>

                <div className="testimonials-wrapper">
                    <div className="testimonial-card">
                        <p>"Incredible attention to detail and pacing. My engagement doubled after working with you!"</p>
                        <h4>- Content Creator</h4>
                    </div>
                    <div className="testimonial-card">
                        <p>"Professional, fast, and creative. The best editor I've hired."</p>
                        <h4>- Brand Manager</h4>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ClientWork;
