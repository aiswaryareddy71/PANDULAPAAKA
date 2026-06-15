import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Hero from '../components/Hero';
import AboutUs from '../components/AboutUs';
import { Link } from 'react-router-dom';

const Home = () => {
    const [rooms, setRooms] = useState([]);

    // Sample data for luxury hotel reviews
    const reviews = [
        { id: 1, name: "Aravind Swamy", role: "Business Traveler", text: "The Executive Suite at Pandulapaka exceeded all expectations. Exceptional hospitality, pristine luxury, and the emerald gold aesthetic is visually stunning.", rating: "⭐⭐⭐⭐⭐" },
        { id: 2, name: "Dr. Meera Reddy", role: "Leisure Guest", text: "A true sanctuary. The attention to detail from the check-in welcome drinks to the dynamic fine dining options makes it an elite destination.", rating: "⭐⭐⭐⭐⭐" },
        { id: 3, name: "Vikram Malhotra", role: "Family Vacation", text: "Impeccable service, beautifully designed rooms, and an incredibly warm staff. Easily the finest luxury destination stay available.", rating: "⭐⭐⭐⭐⭐" }
    ];

    useEffect(() => {
        axios.get('http://localhost:5000/api/rooms')
            .then(res => setRooms(res.data))
            .catch(err => console.error("Database connection check failed:", err));
    }, []);

    return (
        <div>
            <Hero />
            
            {/* Dynamic Accommodations Catalog */}
            <section id="rooms" style={{ padding: '80px 5%', maxWidth: '1200px', margin: '0 auto' }}>
                <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                    <p style={{ color: 'var(--accent)', letterSpacing: '3px', fontWeight: '600', margin: '0 0 10px 0', fontSize: '0.9rem' }}>ACCOMMODATIONS</p>
                    <h2 style={{ fontSize: '2.8rem', color: 'var(--primary)', margin: '0' }}>Our Luxury Rooms & Suites</h2>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '40px' }}>
                    {rooms.map(room => (
                        <div key={room.id} style={{ background: '#FFF', boxShadow: '0 5px 20px rgba(0,0,0,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                            <img src={room.image} alt={room.name} style={{ width: '100%', height: '240px', objectFit: 'cover' }} />
                            <div style={{ padding: '25px' }}>
                                <h3 style={{ margin: '0 0 10px 0', fontSize: '1.5rem', color: 'var(--primary)' }}>{room.name}</h3>
                                <p style={{ color: 'var(--accent)', fontWeight: '600', fontSize: '1.2rem', margin: '0 0 15px 0' }}>
                                    ₹{room.pricePerNight.toLocaleString('en-IN')} <span style={{ fontSize: '0.85rem', color: '#777', fontWeight: 'normal' }}>/ night</span>
                                </p>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
                                    {room.amenities.map((amenity, index) => (
                                        <span key={index} style={{ background: '#f0f0f0', padding: '4px 10px', fontSize: '0.75rem', borderRadius: '50px', color: '#555' }}>
                                            {amenity}
                                        </span>
                                    ))}
                                </div>
                                {/* Replace the old button inside frontend/src/pages/Home.jsx with this routing link */}
<Link to={`/room/${room.id}`} className="btn-gold" style={{ textDecoration: 'none', display: 'block', textAlign: 'center' }}>
    View Room Options
</Link>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* About Us Component */}
            <AboutUs />

            {/* Premium Reviews Section */}
            <section id="reviews" style={{ padding: '80px 5%', background: '#F0F4F1' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                        <p style={{ color: 'var(--accent)', letterSpacing: '3px', fontWeight: '600', margin: '0 0 10px 0', fontSize: '0.9rem' }}>TESTIMONIALS</p>
                        <h2 style={{ fontSize: '2.8rem', color: 'var(--primary)', margin: '0' }}>What Our Royal Guests Say</h2>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
                        {reviews.map(review => (
                            <div key={review.id} style={{ background: '#FFF', padding: '30px', borderRadius: '4px', boxShadow: '0 4px 15px rgba(0,0,0,0.03)', borderTop: '4px solid var(--accent)' }}>
                                <div style={{ color: 'var(--accent)', marginBottom: '15px', fontSize: '1.1rem' }}>{review.rating}</div>
                                <p style={{ color: '#444', fontStyle: 'italic', lineHeight: '1.6', marginBottom: '20px' }}>"{review.text}"</p>
                                <div>
                                    <h4 style={{ margin: '0 0 2px 0', color: 'var(--primary)', fontSize: '1.1rem' }}>{review.name}</h4>
                                    <small style={{ color: '#888' }}>{review.role}</small>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;