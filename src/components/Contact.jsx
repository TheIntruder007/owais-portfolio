import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Instagram, MapPin } from 'lucide-react';
import emailjs from '@emailjs/browser';
import './Contact.css';

const Contact = () => {
    const form = useRef();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const sendEmail = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        emailjs
            .sendForm(
                'service_wkrzwwe',
                'template_fnee4yf',
                form.current,
                '_Ln5M0T6f0w867ta7'
            )
            .then(
                () => {
                    alert('Message successfully sent!');
                    setIsSubmitting(false);
                    e.target.reset();
                },
                (error) => {
                    alert('Failed to send the message, please try again.');
                    console.error('EmailJS Error:', error.text);
                    setIsSubmitting(false);
                }
            );
    };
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

                    <form ref={form} onSubmit={sendEmail} className="contact-form">
                        <div className="form-group">
                            <label>Name</label>
                            <input type="text" name="name" placeholder="Your Name" required />
                        </div>
                        <div className="form-group">
                            <label>Email</label>
                            <input type="email" name="email" placeholder="Your Email" required />
                        </div>
                        <div className="form-group">
                            <label>Project Type</label>
                            <select name="project" required>
                                <option value="">Select Project Type</option>
                                <option value="YouTube Video">YouTube Video</option>
                                <option value="Instagram Reel / TikTok">Instagram Reel / TikTok</option>
                                <option value="Brand Commercial">Brand Commercial</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Message</label>
                            <textarea name="message" rows="5" placeholder="Tell me about your project..." required></textarea>
                        </div>
                        <button type="submit" className="submit-btn" disabled={isSubmitting}>
                            {isSubmitting ? 'Sending...' : 'Send Message'}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
