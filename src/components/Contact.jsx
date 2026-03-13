import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Instagram, MapPin } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    return (
        <section id="contact" className="section-padding contact-section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="section-header center"
                >
                    <h2>Let's Create Together</h2>
                    <p className="contact-subtitle">Ready to take your content to the next level?</p>
                </motion.div>

                <div className="contact-container">
                    <div className="contact-info">
                        <div className="contact-item">
                            <div className="icon-box"><Mail /></div>
                            <div>
                                <h4>Email Me</h4>
                                <a href="mailto:owaisaminbhavi@gmail.com">owaisaminbhavi@gmail.com</a>
                            </div>
                        </div>
                        <div className="contact-item">
                            <div className="icon-box"><Phone /></div>
                            <div>
                                <h4>Phone / WhatsApp</h4>
                                <div className="phone-numbers">
                                    <a href="tel:+916361398572">+91 6361398572</a>
                                    <a href="tel:+918147503337">+91 8147503337</a>
                                </div>
                            </div>
                        </div>
                        <div className="contact-item">
                            <div className="icon-box"><MapPin /></div>
                            <div>
                                <h4>Location</h4>
                                <span>Dharwad, Karnataka</span>
                            </div>
                        </div>
                    </div>

                    <form className="contact-form">
                        <div className="form-group">
                            <label>Name</label>
                            <input type="text" placeholder="Your Name" />
                        </div>
                        <div className="form-group">
                            <label>Email</label>
                            <input type="email" placeholder="Your Email" />
                        </div>
                        <div className="form-group">
                            <label>Project Type</label>
                            <select>
                                <option>Select Project Type</option>
                                <option>YouTube Video</option>
                                <option>Instagram Reel / TikTok</option>
                                <option>Brand Commercial</option>
                                <option>Other</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Message</label>
                            <textarea rows="5" placeholder="Tell me about your project..."></textarea>
                        </div>
                        <button type="submit" className="submit-btn">Send Message</button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
