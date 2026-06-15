import React from 'react';

const AboutUs = () => {
    return (
        <section id="about" style={{
            padding: '80px 5%',
            background: '#FFF',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))',
            gap: '50px',
            alignItems: 'center',
            maxWidth: '1200px',
            margin: '0 auto'
        }}>
            {/* Left Column: Premium Images */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                <img src="https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400" alt="Luxury Hotel Lobby" style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '4px' }} />
                <img src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400" alt="Hotel Spa" style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '4px', marginTop: '30px' }} />
            </div>

            {/* Right Column: Story */}
            <div>
                <p style={{ color: 'var(--accent)', letterSpacing: '3px', fontWeight: '600', margin: '0 0 10px 0', fontSize: '0.9rem' }}>OUR STORY</p>
                <h2 style={{ fontSize: '2.8rem', color: 'var(--primary)', margin: '0 0 20px 0', lineHeight: '1.2' }}>A Legacy of Exceptional Indian Hospitality</h2>
                <p style={{ color: '#555', lineHeight: '1.8', marginBottom: '20px' }}>
                    Rooted in rich heritage, Pandulapaka Hotels & Resorts redefines the paradigm of luxury living. We seamlessly blend world-class, state-of-the-art infrastructure with traditional warmth to offer our distinguished guests an unparalleled experience.
                </p>
                <p style={{ color: '#555', lineHeight: '1.8', marginBottom: '30px' }}>
                    From curated fine dining culinary journeys to bespoke aesthetic suites designed for ultimate relaxation, every detail at Pandulapaka is crafted to perfection.
                </p>
                <div style={{ borderLeft: '4px solid var(--accent)', paddingLeft: '20px', fontStyle: 'italic', color: 'var(--primary)', fontWeight: '600' }}>
                    "Where tradition embraces global luxury to create timeless, grand memories."
                </div>
            </div>
        </section>
    );
};

export default AboutUs;