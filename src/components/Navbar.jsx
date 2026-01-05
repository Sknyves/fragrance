import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';

const Navbar = () => {
    const { toggleCart, cartCount } = useCart();

    return (
        <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                padding: '2rem 4rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                zIndex: 10,
                color: '#f5f5f5',
                mixBlendMode: 'difference' // Pour que le texte soit lisible sur fond clair ou sombre
            }}
        >
            <div className="logo" style={{ fontFamily: 'Cinzel, serif', fontSize: '1.5rem', fontWeight: 'bold' }}>
                <Link to="/">AURA</Link>
            </div>

            <ul style={{ display: 'flex', gap: '3rem', listStyle: 'none' }}>
                <li>
                    <Link to="/collection" style={{
                        textTransform: 'uppercase',
                        fontSize: '0.8rem',
                        letterSpacing: '0.1rem',
                        position: 'relative'
                    }}>
                        Collection
                    </Link>
                </li>
                <li>
                    <Link to="/history" style={{
                        textTransform: 'uppercase',
                        fontSize: '0.8rem',
                        letterSpacing: '0.1rem',
                        position: 'relative'
                    }}>
                        Histoire
                    </Link>
                </li>
                <li>
                    <Link to="/collection" style={{
                        textTransform: 'uppercase',
                        fontSize: '0.8rem',
                        letterSpacing: '0.1rem',
                        position: 'relative'
                    }}>
                        Boutique
                    </Link>
                </li>
            </ul>

            <div className="cart" onClick={toggleCart} style={{ cursor: 'pointer' }}>
                <span style={{ fontSize: '0.9rem' }}>PANIER ({cartCount})</span>
            </div>
        </motion.nav>
    );
};

export default Navbar;
