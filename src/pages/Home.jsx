import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}
        >

            <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 1,
                textAlign: 'center',
                pointerEvents: 'none'
            }}>
                <motion.h1
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                    style={{
                        fontSize: '5rem',
                        color: '#ffffff',
                        textShadow: '0 5px 15px rgba(0,0,0,0.2)',
                        letterSpacing: '0.5rem',
                        marginBottom: '0',
                        position: 'relative',
                        zIndex: 2
                    }}
                >
                    AURA
                </motion.h1>

                <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    style={{
                        height: '2px',
                        width: '100px',
                        background: '#b38f00',
                        margin: '1rem auto',
                        position: 'relative',
                        zIndex: 2
                    }}
                />

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
                    style={{
                        fontSize: '1.2rem',
                        color: '#5c4d1e', // Or antique foncé pour la lisibilité
                        letterSpacing: '0.3rem',
                        marginTop: '1rem',
                        textTransform: 'uppercase',
                        fontWeight: '600',
                        position: 'relative',
                        zIndex: 2
                    }}
                >
                    L'essence du luxe
                </motion.p>

                <motion.button
                    onClick={() => navigate('/collection')}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1 }}
                    style={{
                        marginTop: '3rem',
                        padding: '1rem 2rem',
                        background: 'rgba(255, 255, 255, 0.1)',
                        border: '1px solid #b38f00',
                        color: '#b38f00',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1rem',
                        cursor: 'pointer',
                        pointerEvents: 'auto',
                        backdropFilter: 'blur(5px)',
                        position: 'relative',
                        zIndex: 2
                    }}
                    whileHover={{ scale: 1.05, backgroundColor: 'rgba(179, 143, 0, 0.1)' }}
                    whileTap={{ scale: 0.95 }}
                >
                    Découvrir
                </motion.button>
            </div>

            {/* Cadre Décoratif */}
            <div style={{
                position: 'absolute',
                top: '2rem',
                left: '2rem',
                right: '2rem',
                bottom: '2rem',
                border: '1px solid rgba(179, 143, 0, 0.3)',
                pointerEvents: 'none',
                zIndex: 1
            }} />

            {/* Indicateur de Scroll */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                style={{
                    position: 'absolute',
                    bottom: '4rem',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: '#b38f00'
                }}
            >
                <span style={{ fontSize: '0.7rem', letterSpacing: '0.2rem', textTransform: 'uppercase' }}>Scroll</span>
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    style={{
                        width: '1px',
                        height: '40px',
                        background: 'linear-gradient(to bottom, #b38f00, transparent)'
                    }}
                />
            </motion.div>
        </motion.div>
    );
};

export default Home;
