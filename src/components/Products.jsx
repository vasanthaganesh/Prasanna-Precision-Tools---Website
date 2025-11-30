import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const Products = () => {
    const [selectedId, setSelectedId] = useState(null);

    const products = [
        { id: 1, name: "Double Pointing Die", type: "Carbide", desc: "High precision double pointing die for fastener manufacturing.", image: "/images/double-pointing-die.png" },
        { id: 2, name: "Engine Valve Die", type: "Steel", desc: "Durable engine valve die for automotive applications.", image: "/images/engine-valve-die.jpg" },
        { id: 3, name: "Pointing Carbide Die", type: "Carbide", desc: "Standard pointing die with extended life.", image: "/images/pointing-carbide-die.png" },
        { id: 4, name: "Powder Metallurgy Die", type: "PM", desc: "Complex shape capability with powder metallurgy.", image: "/images/powder-metallurgy-die.jpg" },
        { id: 5, name: "Profile Carbide Die", type: "Carbide", desc: "Custom profile die for specialized components.", image: "/images/profile-carbide-die.jpg" },
        { id: 6, name: "Hex Punch", type: "Steel", desc: "Precision hex punch for bolt heading.", image: "/images/hex-punch.jpg" },
    ];

    return (
        <section id="products" className="section products-section">
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Our Products
                </motion.h2>

                <div className="product-grid">
                    {products.map((product, index) => (
                        <motion.div
                            key={product.id}
                            layoutId={product.id}
                            className="product-card glass-panel"
                            onClick={() => setSelectedId(product.id)}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.1,
                                ease: [0.25, 0.1, 0.25, 1.0] // Cubic bezier for smooth ease-out
                            }}
                            whileHover={{
                                y: -10,
                                scale: 1.02,
                                transition: { type: "spring", stiffness: 300, damping: 20 }
                            }}
                        >
                            {product.image ? (
                                <motion.div
                                    className="product-image"
                                    style={{ backgroundImage: `url(${product.image})` }}
                                    whileHover={{ scale: 1.1 }}
                                    transition={{ duration: 0.4 }}
                                ></motion.div>
                            ) : (
                                <div className="product-image-placeholder"></div>
                            )}
                            <motion.h3 layoutId={`title-${product.id}`}>{product.name}</motion.h3>
                            <motion.p layoutId={`type-${product.id}`} className="product-type">{product.type}</motion.p>
                        </motion.div>
                    ))}
                </div>

                <AnimatePresence>
                    {selectedId && (
                        <div className="modal-overlay" onClick={() => setSelectedId(null)}>
                            <motion.div
                                layoutId={selectedId}
                                className="product-modal glass-panel"
                                onClick={(e) => e.stopPropagation()}
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.9, opacity: 0 }}
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            >
                                <button className="close-btn" onClick={() => setSelectedId(null)}>×</button>
                                {products.find(p => p.id === selectedId) && (
                                    <>
                                        {products.find(p => p.id === selectedId).image ? (
                                            <div className="modal-image" style={{ backgroundImage: `url(${products.find(p => p.id === selectedId).image})` }}></div>
                                        ) : (
                                            <div className="modal-image-placeholder"></div>
                                        )}
                                        <motion.h3>{products.find(p => p.id === selectedId).name}</motion.h3>
                                        <motion.p className="modal-type">{products.find(p => p.id === selectedId).type}</motion.p>
                                        <motion.p className="modal-desc">{products.find(p => p.id === selectedId).desc}</motion.p>
                                        <div className="blueprint-lines"></div>
                                    </>
                                )}
                            </motion.div>
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};

export default Products;
