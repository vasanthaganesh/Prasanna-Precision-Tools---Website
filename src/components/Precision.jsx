import { motion } from 'framer-motion';
import { useRef, useState } from 'react';

const Precision = () => {
    const [flipped, setFlipped] = useState(null);

    const machines = [
        {
            id: 1,
            name: "Makino Machine",
            image: "linear-gradient(135deg, #2c3e50, #4ca1af)",
            realImage: "/images/makino.jpg",
            features: ["Japanese Technology", "High Precision", "Error-free"]
        },
        {
            id: 2,
            name: "Mazak Machine",
            image: "linear-gradient(135deg, #434343, #000000)",
            realImage: "/images/mazak.jpg",
            features: ["Advanced Control", "Skilled Manpower", "Efficiency"]
        },

    ];

    return (
        <section id="precision" className="section precision-section">
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Precision Focus
                </motion.h2>

                <div className="carousel-container">
                    <motion.div
                        className="carousel-track"
                        drag="x"
                        dragConstraints={{ right: 0, left: -600 }}
                    >
                        {machines.map((machine) => (
                            <div
                                key={machine.id}
                                className="flip-card-container"
                                onMouseEnter={() => setFlipped(machine.id)}
                                onMouseLeave={() => setFlipped(null)}
                            >
                                <motion.div
                                    className="flip-card"
                                    animate={{ rotateY: flipped === machine.id ? 180 : 0 }}
                                    transition={{ duration: 0.6 }}
                                >
                                    {/* Front Side */}
                                    <div
                                        className="card-front"
                                        style={{ background: machine.image }}
                                    >
                                        <h3>{machine.name}</h3>
                                        <div className="card-overlay">Hover for Details</div>
                                    </div>

                                    {/* Back Side */}
                                    <div className="card-back">
                                        <div className="card-back-image" style={{ backgroundImage: `url(${machine.realImage})` }}></div>
                                        <div className="card-back-content">
                                            <h3>{machine.name}</h3>
                                            <ul>
                                                {machine.features.map((feature, i) => (
                                                    <li key={i}>{feature}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </motion.div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Precision;
