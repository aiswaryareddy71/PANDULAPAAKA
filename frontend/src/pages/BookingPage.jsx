// frontend/src/pages/BookingPage.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const BookingPage = ({ user }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [room, setRoom] = useState(null);
    
    // Reservation Parameters State
    const [dates, setDates] = useState({ checkIn: '', checkOut: '' });

    useEffect(() => {
        axios.get('http://localhost:5000/api/rooms')
            .then(res => {
                const foundRoom = res.data.find(r => r.id === parseInt(id));
                setRoom(foundRoom);
            })
            .catch(err => console.error(err));
    }, [id]);

    if (!room) return <div style={{ padding: '80px', textAlign: 'center' }}>Loading billing statements...</div>;

    // Billing Calculation Rules
    const basePrice = room.pricePerNight;
    const taxesGst = basePrice * 0.18; // Luxury hospitality GST taxation bracket
    const totalCostPerNight = basePrice + taxesGst;

    const handleConfirmBooking = async () => {
        // Guard Check: Require guest to be logged in before booking
        if (!user) {
            alert("🔒 Access Denied: Please log in using the header buttons before reserving a room.");
            return;
        }

        if (!dates.checkIn || !dates.checkOut) {
            alert("Please provide valid entry Check-In and Check-Out reservation dates.");
            return;
        }

        const reservationPayload = {
            userId: user.id,
            roomId: room.id,
            guestName: `${user.firstName} ${user.lastName}`,
            checkInDate: dates.checkIn,
            checkOutDate: dates.checkOut,
            totalPrice: totalCostPerNight
        };

        try {
            const response = await axios.post('http://localhost:5000/api/bookings/confirm', reservationPayload);
            alert(response.data.message);
            navigate('/'); // Route back to the main catalog on success
        } catch (err) {
            alert("Booking confirmation pipeline failure. Try again.");
        }
    };

    return (
        <div style={{ maxWidth: '800px', margin: '40px auto', padding: '0 20px' }}>
            <h1 style={{ color: 'var(--primary)', borderBottom: '2px solid var(--accent)', paddingBottom: '15px' }}>
                Booking Invoice Summary
            </h1>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', marginTop: '30px' }}>
                {/* Left side: Dates Form configuration */}
                <div>
                    <h3 style={{ color: 'var(--primary)' }}>Select Standoff Dates</h3>
                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>Check-In Date:</label>
                        <input type="date" style={{ width: '100%', padding: '10px', border: '1px solid #ccc' }} onChange={(e) => setDates({ ...dates, checkIn: e.target.value })} />
                    </div>
                    <div style={{ marginBottom: '25px' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>Check-Out Date:</label>
                        <input type="date" style={{ width: '100%', padding: '10px', border: '1px solid #ccc' }} onChange={(e) => setDates({ ...dates, checkOut: e.target.value })} />
                    </div>

                    {!user && (
                        <p style={{ color: '#D9534F', fontSize: '0.9rem', fontWeight: '600' }}>
                            ⚠️ Please log into your Pandulapaka guest account to unlock reservation validation.
                        </p>
                    )}
                </div>

                {/* Right side: Detailed Luxury Invoice Sheet Layout */}
                <div style={{ background: '#FFF', padding: '25px', borderRadius: '4px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
                    <h3 style={{ margin: '0 0 15px 0', color: 'var(--primary)' }}>{room.name}</h3>
                    <p style={{ color: '#666', fontSize: '0.9rem', textTransform: 'uppercase', margin: '0 0 20px 0' }}>Type: {room.type}</p>
                    
                    <div style={{ borderTop: '1px solid #EEE', paddingTop: '15px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                            <span>Room Charge (1 Night):</span>
                            <span>₹{basePrice.toLocaleString('en-IN')}.00</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', color: '#777' }}>
                            <span>Hospitality GST (18%):</span>
                            <span>₹{taxesGst.toLocaleString('en-IN')}.00</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '2px dashed #DDD', paddingTop: '15px', fontWeight: 'bold', fontSize: '1.3rem', color: 'var(--primary)' }}>
                            <span>Total Cost:</span>
                            <span>₹{totalCostPerNight.toLocaleString('en-IN')}.00</span>
                        </div>
                    </div>

                    <button onClick={handleConfirmBooking} className="btn-gold" style={{ width: '100%', marginTop: '30px', padding: '12px' }}>
                        Confirm & Reserve Stay
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BookingPage;