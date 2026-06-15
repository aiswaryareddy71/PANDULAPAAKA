import React from 'react';

const Hero = () => {
    return (
        <div style={{
            height: '75vh',
            backgroundImage: `linear-gradient(rgba(10, 54, 34, 0.65), rgba(10, 54, 34, 0.4)), url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1600')`,
            backgroundSize: 'cover', backgroundPosition: 'center',
            display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
            color: '#fff', textAlign: 'center', padding: '0 20px'
        }}>
            <p style={{ letterSpacing: '4px', color: 'var(--accent)', margin: 0, fontWeight: '600' }}>LUXURY HOTELS & RESORTS</p>
            <h1 style={{ fontSize: '3.8rem', margin: '10px 0 20px 0', fontWeight: '400' }}>Where Grandeur Meets Heritage</h1>
            <button className="btn-gold">Explore Rooms</button>
        </div>
    );
};

export default Hero;