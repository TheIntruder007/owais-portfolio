import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play } from 'lucide-react';
import './Portfolio.css';

const categories = ["All", "Fashion edits", "Talking head edits", "YouTube"];

const projects = [
    // Vertical Edits
    { id: 1, title: "High-Retention Hook", category: "Talking head edits", video: "https://res.cloudinary.com/dicp9otke/video/upload/q_auto,f_auto/v1773284738/guzlixh6nvzmhkitdv2i.mp4" },
    { id: 6, title: "Podcast Snippet", category: "Talking head edits", video: "https://res.cloudinary.com/dicp9otke/video/upload/q_auto,f_auto/v1773284923/wgff54tvehhkxcdptqxv.mp4" },
    { id: 7, title: "Value-Driven Advice", category: "Talking head edits", video: "https://res.cloudinary.com/dicp9otke/video/upload/q_auto,f_auto/v1773284992/i00kzsitiha6gsgu1omc.mp4" },
    { id: 3, title: "Streetwear Promo", category: "Fashion edits", video: "https://res.cloudinary.com/dicp9otke/video/upload/q_auto,f_auto/v1773285309/umkvmdkhqblhtnps9ltk.mp4" },
    { id: 8, title: "Aesthetic Lookbook", category: "Fashion edits", video: "https://res.cloudinary.com/dicp9otke/video/upload/q_auto,f_auto/v1773285378/dc4waiwrflpdtjcydsln.mp4" },
    { id: 9, title: "Brand Campaign", category: "Fashion edits", video: "https://res.cloudinary.com/dicp9otke/video/upload/q_auto,f_auto/v1773285481/wlmxl11v13madfmp7o5q.mp4" },
    { id: 10, title: "Cinematic Showcase", category: "Fashion edits", video: "https://res.cloudinary.com/dicp9otke/video/upload/q_auto,f_auto/v1773284663/ovphznofnc0oahadaocy.mp4" },
    { id: 11, title: "Dynamic Reel", category: "Fashion edits", video: "https://res.cloudinary.com/dicp9otke/video/upload/q_auto,f_auto/v1773285079/dav3udyntygrkl3necgg.mp4" },
    { id: 12, title: "Vibrant Color Grade", category: "Fashion edits", video: "https://res.cloudinary.com/dicp9otke/video/upload/q_auto,f_auto/v1773285345/orwchw7fwzqcbdg4eark.mp4" },

    // Cinematic Horizontal Edits
    { id: 2, title: "Cinematic Vlog", category: "YouTube", video: "https://res.cloudinary.com/dicp9otke/video/upload/q_auto,f_auto/v1773285270/twmlttxlsmbq8a8pvuwn.mp4" },
    { id: 4, title: "Engaging Review", category: "YouTube", video: "https://res.cloudinary.com/dicp9otke/video/upload/q_auto,f_auto/v1773285395/h7fai6wg7u3pp0gfknag.mp4" },
];

const Portfolio = () => {
    const [activeCategory, setActiveCategory] = useState("All");
    const [playingId, setPlayingId] = useState(null);

    const filteredProjects = activeCategory === "All"
        ? projects
        : projects.filter(p => p.category === activeCategory);

    return (
        <section id="portfolio" className="section-padding portfolio-section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="section-header center"
                >
                    <h2>Selected Works</h2>
                    <div className="separator"></div>
                </motion.div>

                <div className="filter-buttons">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={activeCategory === cat ? 'active' : ''}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <motion.div layout className="portfolio-grid">
                    <AnimatePresence>
                        {filteredProjects.map((project) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                key={project.id}
                                className={`portfolio-item ${(project.category === 'Fashion edits' || project.category === 'Talking head edits')
                                    ? 'vertical'
                                    : 'horizontal'
                                    }`}
                            >
                                <div
                                    className="portfolio-image"
                                    style={{ backgroundImage: project.image ? `url(${project.image})` : 'none', position: 'relative' }}
                                    onClick={() => project.video && setPlayingId(project.id)}
                                >
                                    {project.video && (
                                        <video
                                            src={project.video}
                                            autoPlay
                                            loop
                                            muted
                                            playsInline
                                            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
                                        />
                                    )}
                                    <div className="portfolio-overlay">
                                        <div className="icon-circle">
                                            <Play size={24} fill="currentColor" />
                                        </div>
                                        <p>{project.category}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>

            <AnimatePresence>
                {playingId && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="video-modal"
                        onClick={() => setPlayingId(null)}
                    >
                        <button className="close-modal" onClick={() => setPlayingId(null)}>×</button>
                        <div className="modal-content" onClick={e => e.stopPropagation()}>
                            {projects.find(p => p.id === playingId)?.video && (
                                <video
                                    src={projects.find(p => p.id === playingId).video}
                                    autoPlay
                                    controls
                                    className="modal-video"
                                />
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Portfolio;
