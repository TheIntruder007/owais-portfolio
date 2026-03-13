import React from 'react';
import { motion } from 'framer-motion';
import { Film, Monitor, Zap, Youtube, Palette } from 'lucide-react';
import './Services.css';

const services = [
    { icon: <Monitor size={30} />, title: "Reel Editing", description: "Fast-paced, engaging edits for Instagram & TikTok to maximize retention." },
    { icon: <Film size={30} />, title: "Brand Commercials", description: "Cinematic storytelling for high-end brands and products." },
    { icon: <Youtube size={30} />, title: "YouTube Content", description: "Long-form editing with pacing, sound design, and narrative flow." },
    { icon: <Zap size={30} />, title: "Motion Graphics", description: "Custom animations, titles, and VFX to elevate your visuals." },
    { icon: <Palette size={30} />, title: "Color Grading", description: "Professional color correction and grading for a cinematic look." },
];

const Services = () => {
    return (
        <section id="services" className="section-padding bg-darker">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="section-header center"
                >
                    <h2>Services</h2>
                    <div className="separator"></div>
                </motion.div>

                <div className="services-grid">
                    {services.map((service, index) => (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            key={index}
                            className="service-card"
                        >
                            <div className="service-icon">{service.icon}</div>
                            <h3>{service.title}</h3>
                            <p>{service.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
