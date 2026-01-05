import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { products } from '../data/products';
import { IoArrowBack } from 'react-icons/io5';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const product = products.find(p => p.id === parseInt(id));

    if (!product) {
        return <div style={{ color: 'white', padding: '10rem', textAlign: 'center' }}>Produit introuvable</div>;
    }

    return (
        <div style={{
            width: '100vw',
            minHeight: '100vh',
            background: 'rgba(255, 255, 255, 0.4)',
            backdropFilter: 'blur(5px)',
            display: 'flex',
            flexWrap: 'wrap'
        }}>
            {/* Section Image (Gauche) */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
                style={{
                    flex: '1 1 50%',
                    minWidth: '300px',
                    height: '100vh',
                    position: 'relative'
                }}
            >
                <div style={{
                    width: '100%',
                    height: '100%',
                    backgroundImage: `url(${product.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    filter: 'brightness(0.8)'
                }} />

                <button
                    onClick={() => navigate(-1)}
                    style={{
                        position: 'absolute',
                        top: '6rem',
                        left: '2rem',
                        color: '#1a1a1a',
                        fontSize: '1.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        zIndex: 10,
                        cursor: 'pointer',
                        mixBlendMode: 'difference'
                    }}
                >
                    <IoArrowBack /> Retour
                </button>
            </motion.div>

            {/* Section Info (Droite) */}
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                style={{
                    flex: '1 1 50%',
                    minWidth: '300px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    padding: '4rem 6rem',
                    color: '#1a1a1a'
                }}
            >
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    style={{
                        fontSize: '4rem',
                        marginBottom: '1rem',
                        color: '#d4af37'
                    }}
                >
                    {product.name}
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    style={{
                        fontSize: '2rem',
                        marginBottom: '3rem',
                        fontFamily: 'Montserrat, sans-serif',
                        fontWeight: 300
                    }}
                >
                    {product.price} €
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    style={{
                        height: '1px',
                        width: '100px',
                        background: '#d4af37',
                        marginBottom: '3rem'
                    }}
                />

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.7 }}
                    style={{
                        fontSize: '1.1rem',
                        lineHeight: '1.8',
                        marginBottom: '4rem',
                        maxWidth: '500px',
                        color: '#333333'
                    }}
                >
                    {product.description}
                    <br /><br />
                    Une composition unique qui éveille les sens et laisse une empreinte inoubliable.
                    Chaque goutte est un voyage vers l'excellence.
                </motion.p>

                <motion.button
                    onClick={() => addToCart(product)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    whileHover={{ scale: 1.05, backgroundColor: 'rgba(212, 175, 55, 0.2)' }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                        padding: '1.5rem 3rem',
                        background: 'transparent',
                        border: '1px solid #d4af37',
                        color: '#d4af37',
                        fontSize: '1rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.2rem',
                        width: 'fit-content',
                        cursor: 'pointer'
                    }}
                >
                    Ajouter au Panier
                </motion.button>
            </motion.div>
        </div>
    );
};

export default ProductDetail;
