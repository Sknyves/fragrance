import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        // Suivi de la souris
        const updateMousePosition = (e) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        // Détection du survol d'éléments interactifs
        const handleMouseOver = (e) => {
            if (e.target.closest('a') || e.target.closest('button') || e.target.closest('.pointer')) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        window.addEventListener('mousemove', updateMousePosition);
        window.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', updateMousePosition);
            window.removeEventListener('mouseover', handleMouseOver);
        };
    }, []);

    // Masquer le curseur par défaut sur tout le site via CSS global (à ajouter dans index.scss)

    return (
        <motion.div
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                zIndex: 9999,
                pointerEvents: 'none',
                mixBlendMode: 'difference' // Effet d'inversion cool sur le texte
            }}
            animate={{
                x: mousePosition.x - (isHovering ? 20 : 10), // Centrer le curseur
                y: mousePosition.y - (isHovering ? 20 : 10),
                scale: isHovering ? 1.5 : 1,
            }}
            transition={{
                type: 'spring',
                stiffness: 150,
                damping: 15,
                mass: 0.5
            }}
        >
            <div style={{
                width: isHovering ? '40px' : '20px',
                height: isHovering ? '40px' : '20px',
                borderRadius: '50%',
                border: '1px solid #d4af37', // Cercle doré
                backgroundColor: isHovering ? 'rgba(212, 175, 55, 0.1)' : 'transparent',
                transition: 'width 0.2s, height 0.2s, background-color 0.2s'
            }} />

            {/* Point central */}
            {!isHovering && (
                <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '4px',
                    height: '4px',
                    borderRadius: '50%',
                    backgroundColor: '#d4af37'
                }} />
            )}
        </motion.div>
    );
};

export default CustomCursor;
