import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play } from 'lucide-react';
import './Hero.css';

const specialties = [
    "Cinematic Video Editor",
    "Cinematic Reels & Brand Video Editor",
    "Brand Storytelling Editor"
];

const Hero = () => {
    const [currentSpecialty, setCurrentSpecialty] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSpecialty((prev) => (prev + 1) % specialties.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section id="hero" className="hero-section">
            <div className="hero-bg">
                <div className="glow-orb top-left"></div>
                <div className="glow-orb bottom-right"></div>
            </div>

            <div className="floating-cards">
                <motion.div
                    className="floating-card-wrapper card-1"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                >
                    <div className="floating-card">
                        <div className="card-image">
                            <video src="https://res.cloudinary.com/dicp9otke/video/upload/q_auto,f_auto/v1773284738/guzlixh6nvzmhkitdv2i.mp4" autoPlay loop muted playsInline className="floating-video" />
                            <Play className="play-icon" size={24} fill="currentColor" />
                        </div>
                        <span className="card-label">Instagram Reel</span>
                    </div>
                </motion.div>

                <motion.div
                    className="floating-card-wrapper card-2"
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                >
                    <div className="floating-card">
                        <div className="card-image">
                            <video src="https://res.cloudinary.com/dicp9otke/video/upload/q_auto,f_auto/v1773285309/umkvmdkhqblhtnps9ltk.mp4" autoPlay loop muted playsInline className="floating-video" />
                            <Play className="play-icon" size={24} fill="currentColor" />
                        </div>
                        <span className="card-label">Fashion Promo</span>
                    </div>
                </motion.div>

                <motion.div
                    className="floating-card-wrapper card-3"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                >
                    <div className="floating-card">
                        <div className="card-image">
                            <video src="https://res.cloudinary.com/dicp9otke/video/upload/q_auto,f_auto/v1773285270/twmlttxlsmbq8a8pvuwn.mp4" autoPlay loop muted playsInline className="floating-video" />
                            <Play className="play-icon" size={24} fill="currentColor" />
                        </div>
                        <span className="card-label">Product Commercial</span>
                    </div>
                </motion.div>
            </div>

            <div className="container hero-content">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="hero-title">
                        <span className="animated-gradient-text">Owais Aminbhavi</span> <br />
                        <div className="specialty-wrapper">
                            <AnimatePresence mode="wait">
                                <motion.span
                                    key={currentSpecialty}
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -15 }}
                                    transition={{ duration: 0.4 }}
                                    className="rotating-text"
                                >
                                    {specialties[currentSpecialty]}
                                </motion.span>
                            </AnimatePresence>
                        </div>
                    </h1>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    className="hero-subtitle"
                >
                    I craft high-retention reels, brand promos, and cinematic edits that help creators and businesses stand out.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="hero-cta"
                >
                    <a href="#showreel" className="btn btn-primary btn-glow">
                        <Play size={18} fill="currentColor" /> Watch My Showreel
                    </a>
                    <a href="#contact" className="btn btn-outline btn-glow">Hire Me</a>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
