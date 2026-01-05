import React from 'react';
import { motion } from 'framer-motion';

const History = () => {
    return (
        <div style={{
            padding: '8rem 4rem',
            minHeight: '100vh',
            background: 'rgba(255, 255, 255, 0.4)',
            backdropFilter: 'blur(10px)',
            color: '#1a1a1a'
        }}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}
            >
                <h1 style={{
                    fontFamily: 'Cinzel, serif',
                    fontSize: '4rem',
                    marginBottom: '3rem',
                    color: '#b38f00'
                }}>
                    NOTRE HISTOIRE
                </h1>

                <p style={{
                    fontFamily: 'Montserrat, sans-serif',
                    fontSize: '1.2rem',
                    lineHeight: '2',
                    marginBottom: '2rem',
                    textAlign: 'justify'
                }}>
                    AURA est née d'une vision simple : capturer l'éphémère pour le rendre éternel.
                    Fondée au cœur de Grasse, notre maison perpétue un savoir-faire ancestral tout en
                    embrassant la modernité. Chaque fragrance est une architecture invisible, construite
                    note après note pour éveiller une émotion brute.
                </p>

                <p style={{
                    fontFamily: 'Montserrat, sans-serif',
                    fontSize: '1.2rem',
                    lineHeight: '2',
                    marginBottom: '4rem',
                    textAlign: 'justify'
                }}>
                    Nous croyons que le luxe ne réside pas dans l'ostentation, mais dans la justesse
                    d'un accord parfait. Nos ingrédients sont sourcés aux quatre coins du monde,
                    choisis pour leur rareté et leur pureté. AURA n'est pas seulement un parfum,
                    c'est une présence, une signature, une trace d'or dans l'air.
                </p>

                <div style={{
                    width: '100px',
                    height: '2px',
                    background: '#b38f00',
                    margin: '0 auto'
                }} />
            </motion.div>
        </div>
    );
};

export default History;
