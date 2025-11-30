import { motion } from 'framer-motion';

const Mission = () => {
    return (
        <section id="mission" className="section mission-section">
            <div className="mission-background">
                <div className="glowing-ring"></div>
            </div>

            <div className="container mission-container">
                <motion.div
                    className="mission-content glass-panel"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <motion.h2
                        className="mission-title"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                    >
                        Our Mission
                    </motion.h2>

                    <motion.blockquote
                        className="mission-text"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 1 }}
                    >
                        “To provide solution for all cold forging needs by supplying high-quality & high-precision dies.”
                    </motion.blockquote>

                    <motion.div
                        className="mission-decoration"
                        initial={{ width: 0 }}
                        whileInView={{ width: "100px" }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                    ></motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Mission;
