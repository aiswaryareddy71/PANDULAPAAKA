import React from 'react';

const Footer = () => {
    return (
        <footer style={{ background: 'var(--primary)', color: '#FFF', padding: '60px 5% 20px 5%', fontFamily: 'sans-serif' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '40px', marginBottom: '40px' }}>
                
                {/* Brand Info */}
                <div>
                    <h3 style={{ fontFamily: 'Playfair Display', color: 'var(--accent)', fontSize: '1.8rem', margin: '0 0 20px 0' }}>PANDULAPAKA</h3>
                    <p style={{ color: '#CCC', fontSize: '0.95rem', lineHeight: '1.6' }}>
                        Experience the gold standard of Indian heritage and grand hospitality. Your ultra-luxury getaway awaits.
                    </p>
                </div>

                {/* Quick Navigation Links */}
                <div>
                    <h4 style={{ color: '#FFF', margin: '0 0 20px 0', borderBottom: '1px solid rgba(212,175,55,0.3)', paddingBottom: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>Quick Links</h4>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <li><a href="#home" style={{ color: '#CCC', textDecoration: 'none', fontSize: '0.95rem' }}>Home</a></li>
                        <li><a href="#rooms" style={{ color: '#CCC', textDecoration: 'none', fontSize: '0.95rem' }}>Rooms & Suites</a></li>
                        <li><a href="#about" style={{ color: '#CCC', textDecoration: 'none', fontSize: '0.95rem' }}>Our Heritage</a></li>
                        <li><a href="#reviews" style={{ color: '#CCC', textDecoration: 'none', fontSize: '0.95rem' }}>Guest Reviews</a></li>
                    </ul>
                </div>

                {/* Rich Contact Info */}
                <div>
                    <h4 style={{ color: '#FFF', margin: '0 0 20px 0', borderBottom: '1px solid rgba(212,175,55,0.3)', paddingBottom: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>Contact Directly</h4>
                    <p style={{ color: '#CCC', fontSize: '0.95rem', margin: '0 0 12px 0' }}>📍 123 Heritage Palace Road, Luxury District, India</p>
                    <p style={{ color: '#CCC', fontSize: '0.95rem', margin: '0 0 12px 0' }}>📞 +91 44 1234 5678</p>
                    <p style={{ color: '#CCC', fontSize: '0.95rem', margin: '0 0 12px 0' }}>✉️ reservations@pandulapakahotels.com</p>
                </div>
            </div>

            {/* Footer Bottom Bar */}
            <div style={{ textAlignment: 'center', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '20px', textAlign: 'center', fontSize: '0.85rem', color: '#AAA' }}>
                &copy; {new Date().getFullYear()} Pandulapaka Hotels & Resorts. All Rights Reserved.
            </div>
        </footer>
    );
};

export default Footer;