// backend/routes/roomRoutes.js
const express = require('express');
const router = express.Router();

module.exports = (db) => {
    // Route 1: Fetch all rooms
    router.get('/', async (req, res) => {
        try {
            const rooms = await db.all('SELECT * FROM rooms');
            // Format amenities back into an array for the frontend
            const formattedRooms = rooms.map(room => ({
                ...room,
                amenities: room.amenities.split(',')
            }));
            res.json(formattedRooms);
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    });

    // Route 2: Seed initial room data
        // Route 2: Seed exact room types for Pandulapaka
    router.get('/seed', async (req, res) => {
        try {
            await db.exec('DELETE FROM rooms'); // Wipe out previous sample data
            
            const insertStmt = await db.prepare(`
                INSERT INTO rooms (name, type, pricePerNight, amenities, image) 
                VALUES (?, ?, ?, ?, ?)
            `);

            // 1. Deluxe Room
            await insertStmt.run(
                "Pandulapaka Deluxe Room", 
                "Deluxe", 
                3500, 
                "Room service,Hotwater service", 
                "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800"
            );

            // 2. Super Deluxe Room
            await insertStmt.run(
                "Pandulapaka Super Deluxe Room", 
                "Super Deluxe", 
                5500, 
                "Room service,Laundry and other services,Hotwater service", 
                "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800"
            );

            // 3. Suite Room
            await insertStmt.run(
                "Pandulapaka Royal Suite", 
                "Suite", 
                8500, 
                "Room service,Laundry and other services,Hotwater service,Extra bed", 
                "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800"
            );

            await insertStmt.finalize();
            res.status(201).json({ message: "Pandulapaka customized room tiers database seeded successfully!" });
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    });
        return router;
};