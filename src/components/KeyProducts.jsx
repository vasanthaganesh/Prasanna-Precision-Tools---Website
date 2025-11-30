import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';

const KeyProducts = () => {
    const [sliderPosition, setSliderPosition] = useState(50);
    const containerRef = useRef(null);

    const handleMouseMove = (e) => {
        if (containerRef.current) {
            const rect = containerRef.current.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const percentage = (x / rect.width) * 100;
            setSliderPosition(Math.min(Math.max(percentage, 0), 100));
        }
    };

    const handleTouchMove = (e) => {
        if (containerRef.current) {
            const rect = containerRef.current.getBoundingClientRect();
            const x = e.touches[0].clientX - rect.left;
            const percentage = (x / rect.width) * 100;
            setSliderPosition(Math.min(Math.max(percentage, 0), 100));
        }
    };

    return (
        <section id="key-products" className="section key-products-section">
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Key Products Comparison
                </motion.h2>

                <div
                    className="comparison-container"
                    ref={containerRef}
                    onMouseMove={handleMouseMove}
                    onTouchMove={handleTouchMove}
                >
                    {/* Image 1 (Left/Bottom) */}
                    <div className="comparison-item item-1">
                        <div className="comparison-content">
                            <h3>Segmental Dies</h3>
                            <p>High durability and precision for complex shapes.</p>
                        </div>
                        <div className="comparison-bg bg-1"></div>
                    </div>

                    {/* Image 2 (Right/Top) - Clipped */}
                    <div
                        className="comparison-item item-2"
                        style={{ clipPath: `polygon(${sliderPosition}% 0, 100% 0, 100% 100%, ${sliderPosition}% 100%)` }}
                    >
                        <div className="comparison-content right-aligned">
                            <h3>Powder Metallurgy Dies</h3>
                            <p>Superior wear resistance and surface finish.</p>
                        </div>
                        <div className="comparison-bg bg-2"></div>
                    </div>

                    {/* Slider Handle */}
                    <div
                        className="slider-handle"
                        style={{ left: `${sliderPosition}%` }}
                    >
                        <div className="handle-line"></div>
                        <div className="handle-circle">
                            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M15 18l-6-6 6-6" />
                                <path d="M9 18l6-6-6-6" transform="rotate(180 12 12)" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default KeyProducts;
