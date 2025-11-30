import { motion } from 'framer-motion';

const Exports = () => {
    const countries = [
        { name: "Japan", code: "JP" },
        { name: "Mexico", code: "MX" },
        { name: "Korea", code: "KR" },
        { name: "Spain", code: "ES" },
        { name: "Turkey", code: "TR" },
        { name: "USA", code: "US" },
    ];

    return (
        <section id="exports" className="section exports-section">
            <div className="globe-background">
                <div className="globe-wireframe"></div>
            </div>

            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Global Presence
                </motion.h2>

                <div className="flags-grid">
                    {countries.map((country, index) => (
                        <motion.div
                            key={country.name}
                            className="flag-tile glass-panel"
                            initial={{ opacity: 0, rotateY: 90 }}
                            whileInView={{ opacity: 1, rotateY: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            viewport={{ once: true }}
                            whileHover={{ scale: 1.1, zIndex: 10 }}
                        >
                            <div className="flag-icon">{country.code}</div>
                            <span className="country-name">{country.name}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Exports;
