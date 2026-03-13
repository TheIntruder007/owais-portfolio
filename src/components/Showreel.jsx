import React from 'react';
import { motion } from 'framer-motion';
import './Showreel.css';

const Showreel = () => {
    return (
        <section id="showreel" className="section-padding showreel-section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="section-header center"
                >
                    <h2>Featured Showreel</h2>
                    <div className="separator"></div>
                </motion.div>

                <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="video-container-wrapper"
                >
                    <video
                        className="showreel-video"
                        controls
                        autoPlay
                        loop
                        muted
                        playsInline
                    >
                        <source src="https://res.cloudinary.com/dicp9otke/video/upload/q_auto,f_auto/v1773285726/gdy9p8hwvtw6gymxwrmv.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                </motion.div>
            </div>
        </section>
    );
};

export default Showreel;
