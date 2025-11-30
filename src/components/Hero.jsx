import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const Hero = () => {
    const ref = useRef(null);
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 500], [0, 200]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);

    return (
        <section ref={ref} id="home" className="hero-section">
            <motion.div
                className="hero-background"
                style={{ y }}
            >
                <div className="hero-overlay"></div>
            </motion.div>

            <div className="container hero-content">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    style={{ opacity }}
                >
                    <motion.h1
                        className="hero-title"
                        initial={{ letterSpacing: "0.2em", filter: "blur(10px)" }}
                        animate={{ letterSpacing: "0.05em", filter: "blur(0px)" }}
                        transition={{ duration: 1.2, delay: 0.2 }}
                    >
                        Prasanna Precision Tools
                    </motion.h1>

                    <motion.p
                        className="hero-tagline"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                    >
                        A Precision Tooling Company — Solution for All Your Cold Forging Needs
                    </motion.p>

                    <motion.div
                        className="hero-cta"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 1.2 }}
                    >
                        <button className="btn-primary">
                            Talk to Us
                            <span className="btn-ripple"></span>
                        </button>
                    </motion.div>
                </motion.div>


            </div>
        </section>
    );
};

export default Hero;
