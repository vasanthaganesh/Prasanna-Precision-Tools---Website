import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Services = () => {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.2,
    });

    const progressVariants = {
        hidden: { width: 0 },
        visible: (custom) => ({
            width: `${custom}%`,
            transition: { duration: 1.5, ease: "easeOut", delay: 0.5 }
        }),
    };

    return (
        <section id="services" className="section services-section">
            <div className="container">
                <div className="split-layout reverse">
                    {/* Left Side: Visuals */}
                    <motion.div
                        className="services-visuals"
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <div className="image-stack">
                            <div className="stack-item item-1"></div>
                            <div className="stack-item item-2"></div>
                            <div className="stack-item item-3"></div>
                        </div>
                    </motion.div>

                    {/* Right Side: Content */}
                    <div className="services-content" ref={ref}>
                        <motion.h2
                            className="section-title"
                            initial={{ opacity: 0, x: 50 }}
                            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
                            transition={{ duration: 0.6 }}
                        >
                            What Do We Do?
                        </motion.h2>

                        <motion.p
                            className="services-description"
                            initial={{ opacity: 0 }}
                            animate={inView ? { opacity: 1 } : { opacity: 0 }}
                            transition={{ delay: 0.3, duration: 0.6 }}
                        >
                            We specialize in manufacturing high-precision dies that ensure
                            <strong> "First Time Right"</strong> products. Our commitment to quality
                            has driven consistent growth and stock maturity.
                        </motion.p>

                        <div className="progress-bars">
                            <div className="progress-item">
                                <div className="progress-header">
                                    <span>Stock Maturity</span>
                                    <span>57%</span>
                                </div>
                                <div className="progress-track">
                                    <motion.div
                                        className="progress-fill"
                                        variants={progressVariants}
                                        initial="hidden"
                                        animate={inView ? "visible" : "hidden"}
                                        custom={57}
                                    ></motion.div>
                                </div>
                            </div>

                            <div className="progress-item">
                                <div className="progress-header">
                                    <span>Finance Growth</span>
                                    <span>38%</span>
                                </div>
                                <div className="progress-track">
                                    <motion.div
                                        className="progress-fill"
                                        variants={progressVariants}
                                        initial="hidden"
                                        animate={inView ? "visible" : "hidden"}
                                        custom={38}
                                    ></motion.div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;
