import React from 'react';
import Navbar from './Navbar';
import Experience from '../canvas/Experience';

const Layout = ({ children }) => {
    return (
        <>
            <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1 }}>
                <Experience />
            </div>
            <Navbar />
            <main style={{ position: 'relative', zIndex: 1 }}>{children}</main>
        </>
    );
};

export default Layout;
