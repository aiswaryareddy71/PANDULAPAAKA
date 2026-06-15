// backend/routes/bookingRoutes.js
const express = require('express');
const router = express.Router();

module.exports = (db) => {
    
    // 1. PLACE A NEW RESERVATION
    router.post('/confirm', async (req, res) => {
        const { userId, roomId, guestName, checkInDate, checkOutDate, totalPrice } = req.body;

        if (!userId || !roomId || !checkInDate || !checkOutDate) {
            return res.status(400).json({ message: "Missing required booking specifications." });
        }

        try {
            // Save the structured invoice straight into SQLite
            await db.run(`
                INSERT INTO bookings (userId, roomId, guestName, checkInDate, checkOutDate, totalPrice)
                VALUES (?, ?, ?, ?, ?, ?)
            `, [userId, roomId, guestName, checkInDate, checkOutDate, totalPrice]);

            res.status(201).json({ message: "Reservation confirmed! Your stay at Pandulapaka has been successfully booked." });
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    });

    return router;
};