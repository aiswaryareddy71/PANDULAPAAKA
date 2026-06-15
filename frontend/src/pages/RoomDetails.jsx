// frontend/src/pages/RoomDetails.jsx
import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const RoomDetails = () => {
    const { id } = useParams(); // Grabs the room ID from the URL link
    const navigate = useNavigate();
    const [room, setRoom] = useState(null);
    const [allRooms, setAllRooms] = useState([]);

    useEffect(() => {
        // Fetch all rooms to isolate the active one and build recommendations
        axios.get('http://localhost:5000/api/rooms')
            .then(res => {
                setAllRooms(res.data);
                const foundRoom = res.data.find(r => r.id === parseInt(id));
                setRoom(foundRoom);
            })
            .catch(err => console.error("Error fetching room details:", err));
    }, [id]);

    if (!room) {
        return <div style={{ padding: '100px', textAlign: 'center' }}>Loading ultra-luxury room specifications...</div>;
    }

    // Filter out the current room to recommend alternative options
    const recommendedRooms = allRooms.filter(r => r.id !== room.id);

    // Dynamic cost calculation based on room type
    const extraBedCost = room.type === "Suite" ? 1500 : 1000;

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 5%' }}>
            
            {/* Back to Catalog Link */}
            <Link to="/" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: '600', display: 'inline-block', marginBottom: '20px' }}>
                ← Back to Accommodations
            </Link>

            {/* Main Showcase Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '50px', marginBottom: '80px' }}>
                
                {/* Left Side: Room Big Picture */}
                <div>
                    <img src={room.image} alt={room.name} style={{ width: '100%', height: '450px', objectFit: 'cover', borderRadius: '4px', boxShadow: '0 8px 30px rgba(0,0,0,0.1)' }} />
                </div>

                {/* Right Side: Detailed Descriptions & Booking Trigger */}
                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <span style={{ color: 'var(--accent)', letterSpacing: '3px', fontWeight: '600', fontSize: '0.9rem', textTransform: 'uppercase' }}>
                        Premium {room.type} Tier
                    </span>
                    <h1 style={{ fontSize: '3rem', color: 'var(--primary)', margin: '10px 0 20px 0', lineHeight: '1.1' }}>
                        {room.name}
                    </h1>
                    
                    <p style={{ fontSize: '1.8rem', color: 'var(--primary)', fontWeight: 'bold', margin: '0 0 20px 0' }}>
                        ₹{room.pricePerNight.toLocaleString('en-IN')} <span style={{ fontSize: '1rem', color: '#666', fontWeight: 'normal' }}>/ night</span>
                    </p>

                    <p style={{ color: '#555', lineHeight: '1.8', marginBottom: '25px' }}>
                        Experience the gold standard of luxury living. Designed meticulously with tailored premium architecture, this layout ensures ultimate relaxation, spacious configurations, and top-tier hospitality around the clock.
                    </p>

                    {/* Amenities List */}
                    <h3 style={{ color: 'var(--primary)', margin: '0 0 10px 0' }}>Included Amenities</h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '30px' }}>
                        {room.amenities.map((amenity, idx) => (
                            <span key={idx} style={{ background: '#E8EFEA', color: 'var(--primary)', padding: '6px 16px', borderRadius: '50px', fontSize: '0.85rem', fontWeight: '600' }}>
                                ✓ {amenity}
                            </span>
                        ))}
                    </div>

                    {/* Extra Bedding Pricing Information */}
                    <div style={{ background: '#FBF8F0', borderLeft: '4px solid var(--accent)', padding: '15px 20px', marginBottom: '35px', borderRadius: '0 4px 4px 0' }}>
                        <strong style={{ color: 'var(--primary)' }}>Optional Extra Bedding:</strong> 
                        <p style={{ margin: '5px 0 0 0', color: '#666', fontSize: '0.9rem' }}>
                            Need an extra bed? Available upon check-in setup request for an additional <strong>₹{extraBedCost.toLocaleString('en-IN')}</strong> per night.
                        </p>
                    </div>

                    {/* Replace the old booking button inside RoomDetails.jsx with this operational routing step */}
<Link to={`/book/${room.id}`} className="btn-gold" style={{ textDecoration: 'none', display: 'block', textAlign: 'center' }}>
    Proceed to Booking Summary
</Link>
                </div>
            </div>

            {/* Recommended Rooms Section at Bottom */}
            {recommendedRooms.length > 0 && (
                <section style={{ borderTop: '1px solid #E0E0E0', paddingTop: '60px' }}>
                    <h2 style={{ fontSize: '2.2rem', color: 'var(--primary)', marginBottom: '40px', textAlign: 'center' }}>
                        Recommended Accommodations
                    </h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
                        {recommendedRooms.slice(0, 2).map(recRoom => (
                            <div key={recRoom.id} style={{ background: '#FFF', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', borderRadius: '4px', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                                <img src={recRoom.image} alt={recRoom.name} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                                <div style={{ padding: '20px', flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                    <div>
                                        <h3 style={{ margin: '0 0 8px 0', color: 'var(--primary)' }}>{recRoom.name}</h3>
                                        <p style={{ color: 'var(--accent)', fontWeight: '600', margin: '0 0 15px 0' }}>
                                            ₹{recRoom.pricePerNight.toLocaleString('en-IN')} / night
                                        </p>
                                    </div>
                                    <Link to={`/room/${recRoom.id}`} className="btn-gold" style={{ textDecoration: 'none', textAlign: 'center', padding: '10px', fontSize: '0.9rem', display: 'block' }}>
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

        </div>
    );
};

export default RoomDetails;