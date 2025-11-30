import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const About = () => {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.2,
    });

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
        hidden: { opacity: 0, x: -50 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.8, ease: "easeOut" },
        },
    };

    return (
        <section id="about" className="section about-section">
            <div className="container">
                <div className="split-layout">
                    {/* Left Side: Text Content */}
                    <motion.div
                        className="about-content"
                        ref={ref}
                        variants={containerVariants}
                        initial="hidden"
                        animate={inView ? "visible" : "hidden"}
                    >
                        <motion.h2 variants={itemVariants} className="section-title">
                            Where We Are Now
                        </motion.h2>
                        <motion.div variants={itemVariants} className="about-text">
                            <p>
                                Prasanna Precision Tools stands at the forefront of the cold forging industry.
                                With an ISO 9001:2015 certification and a highly skilled workforce, we deliver
                                precision that meets global standards.
                            </p>
                            <p>
                                Our footprint extends across the globe, exporting high-quality dies to
                                <strong> Turkey, Mexico, Spain, and beyond</strong>. We combine traditional
                                craftsmanship with modern engineering to ensure every tool we produce is a
                                masterpiece of durability and accuracy.
                            </p>
                        </motion.div>

                        <motion.div variants={itemVariants} className="stats-grid">
                            <div className="stat-item">
                                <span className="stat-number">ISO</span>
                                <span className="stat-label">Certified</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-number">25+</span>
                                <span className="stat-label">Years Exp.</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-number">10+</span>
                                <span className="stat-label">Countries</span>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right Side: Gear Animation & Cards */}
                    <div className="about-visuals">
                        <div className="gear-container">
                            <motion.div
                                className="gear-ring"
                                animate={{ rotate: 360 }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            >
                                {/* Simple SVG Gear Representation */}
                                <svg viewBox="0 0 100 100" className="gear-svg">
                                    <path d="M50 0 L60 10 L70 0 L80 10 L90 0 L100 20 L80 40 L100 60 L80 80 L60 100 L40 80 L20 100 L0 80 L20 60 L0 40 L20 20 Z" fill="none" stroke="var(--color-metal-silver)" strokeWidth="1" opacity="0.3" />
                                    <circle cx="50" cy="50" r="30" stroke="var(--color-accent-blue)" strokeWidth="1" fill="none" opacity="0.5" />
                                    <circle cx="50" cy="50" r="20" stroke="var(--color-accent-orange)" strokeWidth="1" fill="none" opacity="0.3" />
                                </svg>
                            </motion.div>
                        </div>

                        <div className="cards-container">
                            {[
                                "Tungsten Carbide Dies",
                                "Cold Forging Dies",
                                "Fastener Heading Dies",
                                "Powder Metallurgy Dies"
                            ].map((item, index) => (
                                <motion.div
                                    key={index}
                                    className="feature-card glass-panel"
                                    initial={{ opacity: 0, x: 50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.2, duration: 0.6 }}
                                    viewport={{ once: true }}
                                    whileHover={{ scale: 1.05, borderColor: "var(--color-accent-blue)" }}
                                >
                                    <div className="card-icon"></div>
                                    <span>{item}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
