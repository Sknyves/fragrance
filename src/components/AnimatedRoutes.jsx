import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Home from '../pages/Home';
import Collection from '../pages/Collection';
import ProductDetail from '../pages/ProductDetail';
import Checkout from '../pages/Checkout';
import History from '../pages/History';

const AnimatedRoutes = () => {
    const location = useLocation();

    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                <Route path="/" element={<Home />} />
                <Route path="/collection" element={<Collection />} />
                <Route path="/history" element={<History />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/checkout" element={<Checkout />} />
            </Routes>
        </AnimatePresence>
    );
};

export default AnimatedRoutes;
