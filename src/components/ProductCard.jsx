import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const ProductCard = ({ product, index }) => {
    return (
        <Link to={`/product/${product.id}`} style={{ textDecoration: 'none' }}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -10 }}
                style={{
                    position: 'relative',
                    width: '100%',
                    height: '500px',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem'
                }}
            >
                <div style={{
                    position: 'relative',
                    width: '100%',
                    flex: '1',
                    overflow: 'hidden',
                    // Border délicate (frame)
                    border: '1px solid rgba(179, 143, 0, 0.1)',
                }}>
                    <div style={{
                        width: '100%',
                        height: '100%',
                        background: `url(${product.image}) center/cover no-repeat`,
                        filter: 'grayscale(20%) sepia(10%)',
                        transition: 'transform 1.2s cubic-bezier(0.16, 1, 0.3, 1), filter 1.2s ease',
                    }}
                        className="product-image"
                    />

                    {/* Overlay subtil au survol */}
                    <div className="hover-overlay" style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        background: 'rgba(255, 255, 255, 0.1)',
                        opacity: 0,
                        transition: 'opacity 0.6s ease'
                    }} />
                </div>

                <div style={{
                    padding: '1rem 0',
                    textAlign: 'center'
                }}>
                    <h3 style={{
                        fontFamily: 'Cinzel, serif',
                        fontSize: '1.2rem',
                        marginBottom: '0.5rem',
                        color: '#1a1a1a',
                        fontWeight: '500'
                    }}>
                        {product.name}
                    </h3>
                    <p style={{
                        fontFamily: 'Montserrat, sans-serif',
                        fontSize: '0.9rem',
                        color: '#b38f00',
                        letterSpacing: '0.15rem',
                        fontWeight: '600'
                    }}>
                        {product.price} €
                    </p>
                </div>

                <style>{`
          .product-image:hover {
            transform: scale(1.05);
            filter: grayscale(0%) sepia(0%);
          }
          div:hover .hover-overlay {
            opacity: 1;
          }
        `}</style>
            </motion.div>
        </Link>
    );
};

export default ProductCard;
