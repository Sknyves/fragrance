import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulation de paiement
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      clearCart();
      setTimeout(() => {
        navigate('/');
      }, 3000);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div style={{
        width: '100vw',
        height: '100vh',
        background: '#050505',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        color: '#d4af37'
      }}>
        <motion.h1
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          style={{ fontFamily: 'Cinzel, serif', fontSize: '3rem', marginBottom: '1rem' }}
        >
          Merci pour votre commande
        </motion.h1>
        <p style={{ color: '#1a1a1a' }}>Un email de confirmation vous a été envoyé.</p>
      </div>
    );
  }

  return (
    <div style={{
      width: '100vw',
      minHeight: '100vh',
      background: 'rgba(255, 255, 255, 0.4)',
      backdropFilter: 'blur(5px)',
      padding: '8rem 4rem',
      color: '#1a1a1a',
      display: 'flex',
      gap: '4rem',
      flexWrap: 'wrap'
    }}>
      {/* Formulaire */}
      <div style={{ flex: '1 1 500px' }}>
        <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: '2.5rem', marginBottom: '3rem', color: '#d4af37' }}>
          Paiement
        </h1>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <input type="text" placeholder="Prénom" required style={inputStyle} />
            <input type="text" placeholder="Nom" required style={inputStyle} />
          </div>
          <input type="email" placeholder="Email" required style={inputStyle} />
          <input type="text" placeholder="Adresse" required style={inputStyle} />
          <div style={{ display: 'flex', gap: '1rem' }}>
            <input type="text" placeholder="Ville" required style={inputStyle} />
            <input type="text" placeholder="Code Postal" required style={inputStyle} />
          </div>

          <h2 style={{ marginTop: '2rem', marginBottom: '1rem', fontFamily: 'Cinzel, serif', color: '#d4af37' }}>Carte Bancaire</h2>
          <input type="text" placeholder="Numéro de carte" required style={inputStyle} />
          <div style={{ display: 'flex', gap: '1rem' }}>
            <input type="text" placeholder="MM/AA" required style={inputStyle} />
            <input type="text" placeholder="CVC" required style={inputStyle} />
          </div>

          <button
            type="submit"
            disabled={isProcessing || cartItems.length === 0}
            style={{
              marginTop: '2rem',
              padding: '1.5rem',
              background: '#d4af37',
              color: '#050505',
              border: 'none',
              textTransform: 'uppercase',
              fontWeight: 'bold',
              letterSpacing: '0.1rem',
              cursor: isProcessing ? 'wait' : 'pointer',
              opacity: isProcessing ? 0.7 : 1
            }}
          >
            {isProcessing ? 'Traitement...' : `Payer ${cartTotal} €`}
          </button>
        </form>
      </div>

      {/* Récapitulatif */}
      <div style={{
        flex: '1 1 300px',
        background: 'rgba(255,255,255,0.05)',
        padding: '2rem',
        height: 'fit-content',
        border: '1px solid rgba(255,255,255,0.1)'
      }}>
        <h2 style={{ fontFamily: 'Cinzel, serif', marginBottom: '2rem', color: '#d4af37' }}>Récapitulatif</h2>
        <ul style={{ listStyle: 'none', marginBottom: '2rem' }}>
          {cartItems.map(item => (
            <li key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span>{item.name} x {item.quantity}</span>
              <span>{item.price * item.quantity} €</span>
            </li>
          ))}
        </ul>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 'bold' }}>
          <span>Total</span>
          <span style={{ color: '#d4af37' }}>{cartTotal} €</span>
        </div>
      </div>
    </div>
  );
};

const inputStyle = {
  padding: '1rem',
  background: 'rgba(0,0,0,0.05)',
  border: '1px solid rgba(0,0,0,0.1)',
  color: '#1a1a1a',
  width: '100%',
  outline: 'none',
  fontSize: '1rem'
};

export default Checkout;
