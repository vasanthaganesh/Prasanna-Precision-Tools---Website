import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Services = () => {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.2,
    });

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const images = [
        "/images/company-1.jpg",
        "/images/company-2.jpg",
        "/images/company-3.jpg"
    ];

    const nextImage = (e) => {
        e.stopPropagation();
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
    };

    const prevImage = (e) => {
        e.stopPropagation();
        setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: "easeOut" },
        },
    };

    return (
        <section id="services" className="section services-section">
            <div className="container">
                <motion.div
                    className="split-layout"
                    ref={ref}
                    variants={containerVariants}
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                >
                    {/* Left Side: Content */}
                    <div className="services-content">
                        <motion.h2 variants={itemVariants} className="section-title">
                            What Do We Do?
                        </motion.h2>
                        <motion.div variants={itemVariants} className="services-description">
                            <p>
                                We specialize in <strong>High-Precision Tooling</strong> for cold forging and fastener industries.
                                Our expertise spans across design, manufacturing, and quality assurance.
                            </p>
                        </motion.div>

                        <motion.div variants={itemVariants} className="progress-bars">
                            <div className="progress-item">
                                <div className="progress-header">
                                    <span>Stock Maturity</span>
                                    <span>95%</span>
                                </div>
                                <div className="progress-track">
                                    <motion.div
                                        className="progress-fill"
                                        initial={{ width: 0 }}
                                        animate={inView ? { width: "95%" } : { width: 0 }}
                                        transition={{ duration: 1.5, ease: "easeOut" }}
                                    />
                                </div>
                            </div>
                            <div className="progress-item">
                                <div className="progress-header">
                                    <span>Finance Growth</span>
                                    <span>85%</span>
                                </div>
                                <div className="progress-track">
                                    <motion.div
                                        className="progress-fill"
                                        initial={{ width: 0 }}
                                        animate={inView ? { width: "85%" } : { width: 0 }}
                                        transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                                    />
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Side: Visuals (Stack) */}
                    <motion.div variants={itemVariants} className="services-visuals">
                        <div className="image-stack" onClick={() => setIsModalOpen(true)}>
                            <div className="stack-item item-3" style={{ backgroundImage: `url(${images[2]})`, backgroundSize: 'cover' }}></div>
                            <div className="stack-item item-2" style={{ backgroundImage: `url(${images[1]})`, backgroundSize: 'cover' }}></div>
                            <div className="stack-item item-1" style={{ backgroundImage: `url(${images[0]})`, backgroundSize: 'cover' }}>
                                {/* Content is handled by CSS ::after, but we might want to override or hide it if image is there */}
                            </div>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Modal */}
                <AnimatePresence>
                    {isModalOpen && (
                        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
                            <motion.div
                                className="gallery-modal glass-panel"
                                onClick={(e) => e.stopPropagation()}
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.8, opacity: 0 }}
                            >
                                <button className="close-btn" onClick={() => setIsModalOpen(false)}>×</button>

                                <div className="gallery-content">
                                    <button className="nav-btn prev" onClick={prevImage}>&#8249;</button>
                                    <div className="gallery-image-container">
                                        <motion.img
                                            key={currentImageIndex}
                                            src={images[currentImageIndex]}
                                            alt={`Company Infrastructure ${currentImageIndex + 1}`}
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -20 }}
                                            transition={{ duration: 0.3 }}
                                            className="gallery-image"
                                        />
                                    </div>
                                    <button className="nav-btn next" onClick={nextImage}>&#8250;</button>
                                </div>
                                <h3 className="gallery-title">Company Infrastructure</h3>
                            </motion.div>
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};

export default Services;
