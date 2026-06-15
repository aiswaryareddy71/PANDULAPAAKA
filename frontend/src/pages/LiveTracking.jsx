import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const LiveTracking = () => {
    const [liveRooms, setLiveRooms] = useState([]);

    const fetchStatus = () => {
        axios.get('http://localhost:5000/api/pms/live-rooms')
            .then(res => setLiveRooms(res.data))
            .catch(err => console.error(err));
    };

    useEffect(() => { fetchStatus(); }, []);

    const handleCheckout = async (roomId) => {
        if (window.confirm("Verify checkout statement processing?")) {
            try {
                const res = await axios.post(`http://localhost:5000/api/pms/checkout/${roomId}`);
                alert(res.data.message);
                fetchStatus();
            } catch (err) { alert("Checkout execution failure."); }
        }
    };

    return (
        <div style={{ padding: '40px 5%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid var(--accent)', paddingBottom: '10px' }}>
                <h2 style={{ color: 'var(--primary)', margin: 0 }}>FrontDesk Real-Time Property Tracker</h2>
                <Link to="/internal/billing" className="btn-gold" style={{ padding: '8px 16px', fontSize: '0.8rem', textDecoration: 'none' }}>🛎️ Post Amenity Bill</Link>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginTop: '30px' }}>
                {liveRooms.map(r => {
                    const statusBg = r.status === 'Available' ? '#2E7D32' : r.status === 'Occupied' ? '#C62828' : '#EF6C00';
                    return (
                        <div key={r.id} style={{ background: '#FFF', padding: '20px', borderRadius: '4px', border: '1px solid #E0E0E0' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                                <h3>Room {r.id}</h3>
                                <span style={{ background: statusBg, color: '#FFF', padding: '4px 10px', fontSize: '0.75rem', borderRadius: '50px', height: 'fit-content' }}>{r.status}</span>
                            </div>
                            <small style={{ color: '#666' }}>Type: {r.type}</small>
                            {r.status === 'Occupied' && (
                                <div style={{ background: '#F9F9F9', padding: '10px', marginTop: '10px' }}>
                                    <p style={{ margin: '0 0 5px 0', fontSize: '0.85rem' }}>👤 {r.guestName}</p>
                                    <button onClick={() => handleCheckout(r.id)} style={{ background: '#D9534F', color: '#FFF', border: 'none', padding: '6px', width: '100%', cursor: 'pointer', fontWeight: 'bold', marginTop: '5px' }}>Checkout Guest</button>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default LiveTracking;