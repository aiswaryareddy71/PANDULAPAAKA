import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AmenityBilling = () => {
    const navigate = useNavigate();
    const [rooms, setRooms] = useState([]);
    const [selectedBooking, setSelectedBooking] = useState('');
    const [selectedAmenity, setSelectedAmenity] = useState('');
    const [quantity, setQuantity] = useState(1);

    const amenitiesList = [
        { id: 1, name: "Room service", price: 300 },
        { id: 2, name: "Laundry and other services", price: 450 },
        { id: 3, name: "Extra bed", price: 1200 }
    ];

    useEffect(() => {
        axios.get('http://localhost:5000/api/pms/live-rooms')
            .then(res => setRooms(res.data.filter(r => r.status === 'Occupied')))
            .catch(err => console.error(err));
    }, []);

    const handleBillPost = async (e) => {
        e.preventDefault();
        if(!selectedBooking || !selectedAmenity) { alert("Please complete form selection constraints."); return; }
        try {
            await axios.post('http://localhost:5000/api/pms/charge-amenity', { bookingId: selectedBooking, amenityId: selectedAmenity, quantity: parseInt(quantity) });
            alert("Amenities item successfully added to room folio ledger.");
            navigate('/internal/tracking');
        } catch (err) { alert("Posting transaction failure."); }
    };

    return (
        <div style={{ maxWidth: '500px', margin: '40px auto', padding: '30px', background: '#FFF', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
            <h2 style={{ color: 'var(--primary)', marginTop: 0 }}>Charge Operational Amenity Folio</h2>
            <form onSubmit={handleBillPost}>
                <label style={{display:'block', marginTop:'15px'}}>Occupied Room Account:</label>
                <select style={{width:'100%', padding:'10px', marginTop:'5px'}} onChange={e => setSelectedBooking(e.target.value)}>
                    <option value="">-- Choose Target Room --</option>
                    {rooms.map(r => <option key={r.id} value={r.activeBookingId}>Room {r.id} : {r.guestName}</option>)}
                </select>

                <label style={{display:'block', marginTop:'15px'}}>Service Module / Item:</label>
                <select style={{width:'100%', padding:'10px', marginTop:'5px'}} onChange={e => setSelectedAmenity(e.target.value)}>
                    <option value="">-- Choose Amenity --</option>
                    {amenitiesList.map(a => <option key={a.id} value={a.id}>{a.name} (₹{a.price})</option>)}
                </select>

                <label style={{display:'block', marginTop:'15px'}}>Units Quantity:</label>
                <input type="number" min="1" value={quantity} style={{width:'100%', padding:'10px', marginTop:'5px', boxSizing:'border-box'}} onChange={e => setQuantity(e.target.value)} />
                
                <button type="submit" className="btn-gold" style={{width:'100%', marginTop:'25px'}}>Charge Statement</button>
            </form>
        </div>
    );
};

export default AmenityBilling;