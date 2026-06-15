const express = require('express');
const router = express.Router();

module.exports = (db) => {
    // Live tracking grid for the reception desk
    router.get('/live-rooms', async (req, res) => {
        try {
            const rooms = await db.all(`
                SELECT rooms.id, rooms.name, rooms.type, rooms.status,
                       bookings.guestName, bookings.checkOutDate, bookings.id AS activeBookingId
                FROM rooms 
                LEFT JOIN bookings ON rooms.id = bookings.roomId AND rooms.status = 'Occupied'
            `);
            res.json(rooms);
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    });

    // Charge a customer a service/amenity item
    router.post('/charge-amenity', async (req, res) => {
        const { bookingId, amenityId, quantity } = req.body;
        try {
            await db.run(`
                INSERT INTO booking_amenities (bookingId, amenityId, quantity, orderTime)
                VALUES (?, ?, ?, datetime('now'))
            `, [bookingId, amenityId, quantity]);
            res.status(201).json({ message: "Amenity successfully charged to room account!" });
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    });

    // Check-out checkout trigger
    router.post('/checkout/:roomId', async (req, res) => {
        const { roomId } = req.params;
        try {
            await db.run("UPDATE rooms SET status = 'Dirty/Maintenance' WHERE id = ?", [roomId]);
            res.json({ message: "Guest check-out process completed. Room flagged for cleaning service." });
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    });

    // Seed internal billing amenities catalog 
    router.get('/seed-amenities', async (req, res) => {
        try {
            await db.exec('DELETE FROM hotel_amenities');
            await db.run("INSERT INTO hotel_amenities (name, price) VALUES ('Room service', 300)");
            await db.run("INSERT INTO hotel_amenities (name, price) VALUES ('Laundry and other services', 450)");
            await db.run("INSERT INTO hotel_amenities (name, price) VALUES ('Extra bed', 1200)");
            res.status(201).json({ message: "Hotel amenities seed catalog synchronized successfully!" });
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    });

    return router;
};