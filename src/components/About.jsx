import React from 'react';
import { motion } from 'framer-motion';
import { Code, Edit, Camera, Briefcase, Smartphone } from 'lucide-react';
import './About.css';

const About = () => {
    return (
        <section id="about" className="section-padding about-section">
            <div className="container">
                <div className="about-content">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="about-image-wrapper"
                    >
                        <div className="about-image">
                            <img
                                src="/profile.jpg"
                                alt="Owais Aminbhavi"
                                className="profile-img"
                            />
                        </div>
                        <div className="experience-badge">
                            <span className="years">1+</span>
                            <span className="text">Years of<br />Experience</span>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="about-text"
                    >
                        <h2>About Me</h2>
                        <h3 className="highlight-text">Turning Footages into Masterpieces</h3>
                        <p>
                            I’m <strong>Owais Aminbhavi</strong>, a video editor specializing in cinematic reels, brand promos, and social media content.
                        </p>
                        <p>
                            My focus is creating visually engaging edits with smooth transitions, rhythmic pacing, and strong storytelling to help brands and creators capture attention and increase engagement.
                        </p>

                        <div className="experience-timeline">
                            <h4 className="timeline-title"><Briefcase size={20} /> Professional Experience</h4>

                            <div className="timeline-item">
                                <span className="timeline-date">January 2026</span>
                                <h5 className="timeline-role">Video Editor – NOXI Services</h5>
                                <ul className="timeline-details">
                                    <li>Edited high-retention social media content and promotional videos.</li>
                                    <li>Created engaging edits using cinematic transitions, sound design, and pacing.</li>
                                    <li>Delivered polished content optimized for digital platforms and brand marketing.</li>
                                </ul>
                            </div>

                            <div className="timeline-item">
                                <span className="timeline-date">October 2025</span>
                                <h5 className="timeline-role">Glow World</h5>
                                <ul className="timeline-details">
                                    <li>Edited promotional and branding videos showcasing customized creative wall arts.</li>
                                    <li>Highlighted intricate design details through dynamic transitions and cinematic lighting adjustments.</li>
                                    <li>Delivered visually engaging content tailored to emphasize aesthetic appeal for client marketing.</li>
                                </ul>
                            </div>

                            <div className="timeline-item">
                                <span className="timeline-date">March 2025 – September 2025</span>
                                <h5 className="timeline-role">Video Editor – Azzlias Wardrobe</h5>
                                <ul className="timeline-details">
                                    <li>Created promotional fashion reels and advertisements for brand marketing.</li>
                                    <li>Enhanced visuals and color tone to match premium fashion aesthetics.</li>
                                    <li>Collaborated with the creative director to maintain brand identity.</li>
                                </ul>
                            </div>
                        </div>

                        <div className="skills-row">
                            <div className="skill-item">
                                <Edit size={20} className="skill-icon" />
                                <span>Editing</span>
                            </div>
                            <div className="skill-item">
                                <Camera size={20} className="skill-icon" />
                                <span>Color Grading</span>
                            </div>
                            <div className="skill-item">
                                <Code size={20} className="skill-icon" />
                                <span>Motion Graphics</span>
                            </div>
                            <div className="skill-item">
                                <Smartphone size={20} className="skill-icon" />
                                <span>Reels Optimization</span>
                            </div>
                        </div>

                        <div className="tools-section">
                            <h4>Tools I Use</h4>
                            <div className="tools-grid">
                                <div className="tool-card">
                                    <div className="tool-icon pr">Pr</div>
                                    <span>Adobe Premiere Pro</span>
                                </div>
                                <div className="tool-card">
                                    <div className="tool-icon ae">Ae</div>
                                    <span>Adobe After Effects</span>
                                </div>
                                <div className="tool-card">
                                    <div className="tool-icon ps">Ps</div>
                                    <span>Adobe Photoshop</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
