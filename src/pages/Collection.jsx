import React from 'react';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const Collection = () => {
    return (
        <div style={{
            padding: '8rem 4rem 4rem 4rem',
            minHeight: '100vh',
            background: 'rgba(255, 255, 255, 0.4)',
            backdropFilter: 'blur(10px)'
        }}>
            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                style={{
                    textAlign: 'center',
                    fontSize: '3rem',
                    marginBottom: '4rem',
                    color: '#d4af37',
                    letterSpacing: '0.5rem'
                }}
            >
                COLLECTION EXCLUSIVE
            </motion.h1>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '2rem'
            }}>
                {products.map((product, index) => (
                    <ProductCard key={product.id} product={product} index={index} />
                ))}
            </div>
        </div>
    );
};

export default Collection;
