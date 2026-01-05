import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { IoClose, IoTrashOutline, IoAdd, IoRemove } from 'react-icons/io5';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cartItems, isCartOpen, toggleCart, removeFromCart, updateQuantity, clearCart, cartTotal } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={toggleCart}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background: '#000',
              zIndex: 99,
              cursor: 'pointer'
            }}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              width: '100%',
              maxWidth: '450px',
              height: '100%',
              background: 'rgba(5, 5, 5, 0.95)',
              backdropFilter: 'blur(20px)',
              borderLeft: '1px solid rgba(255, 255, 255, 0.1)',
              zIndex: 100,
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              color: '#f5f5f5'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
              <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '1.5rem', color: '#d4af37' }}>Votre Panier</h2>
              <button onClick={toggleCart} style={{ color: '#f5f5f5', fontSize: '1.5rem', cursor: 'pointer' }}>
                <IoClose />
              </button>
            </div>

            <div style={{ flex: 1, overflowY: 'auto' }}>
              {cartItems.length === 0 ? (
                <p style={{ textAlign: 'center', color: '#888', marginTop: '2rem' }}>Votre panier est vide.</p>
              ) : (
                <>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
                    <button 
                      onClick={clearCart}
                      style={{ 
                        color: '#888', 
                        fontSize: '0.8rem', 
                        textTransform: 'uppercase', 
                        letterSpacing: '0.1rem',
                        cursor: 'pointer',
                        borderBottom: '1px solid #888'
                      }}
                    >
                      Vider le panier
                    </button>
                  </div>
                  <ul style={{ listStyle: 'none' }}>
                    {cartItems.map(item => (
                      <li key={item.id} style={{ display: 'flex', marginBottom: '2rem', gap: '1rem' }}>
                        <div style={{
                          width: '80px',
                          height: '80px',
                          backgroundImage: `url(${item.image})`,
                          backgroundSize: 'cover',
                          backgroundPosition: 'center',
                          borderRadius: '4px'
                        }} />
                        <div style={{ flex: 1 }}>
                          <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>{item.name}</h3>
                          <p style={{ color: '#d4af37', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{item.price} €</p>
                          
                          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <button 
                              onClick={() => updateQuantity(item.id, -1)}
                              style={{ 
                                width: '24px', 
                                height: '24px', 
                                border: '1px solid rgba(255,255,255,0.2)', 
                                display: 'flex', 
                                justifyContent: 'center', 
                                alignItems: 'center',
                                color: '#f5f5f5',
                                cursor: 'pointer'
                              }}
                            >
                              <IoRemove size={12} />
                            </button>
                            <span style={{ fontSize: '0.9rem' }}>{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, 1)}
                              style={{ 
                                width: '24px', 
                                height: '24px', 
                                border: '1px solid rgba(255,255,255,0.2)', 
                                display: 'flex', 
                                justifyContent: 'center', 
                                alignItems: 'center',
                                color: '#f5f5f5',
                                cursor: 'pointer'
                              }}
                            >
                              <IoAdd size={12} />
                            </button>
                          </div>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          style={{ color: '#888', fontSize: '1.2rem', cursor: 'pointer', alignSelf: 'flex-start' }}
                        >
                          <IoTrashOutline />
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem', marginTop: 'auto' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', fontSize: '1.2rem' }}>
                <span>Total</span>
                <span style={{ color: '#d4af37' }}>{cartTotal} €</span>
              </div>
              <Link to="/checkout" onClick={toggleCart}>
                <button 
                  disabled={cartItems.length === 0}
                  style={{
                    width: '100%',
                    padding: '1rem',
                    background: cartItems.length === 0 ? '#333' : '#d4af37',
                    color: cartItems.length === 0 ? '#666' : '#050505',
                    border: 'none',
                    textTransform: 'uppercase',
                    fontWeight: 'bold',
                    letterSpacing: '0.1rem',
                    cursor: cartItems.length === 0 ? 'not-allowed' : 'pointer',
                    transition: 'background 0.3s'
                  }}
                >
                  Commander
                </button>
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Cart;
