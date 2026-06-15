const sqlite3 = require('sqlite3');
const { open } = require('sqlite');

const connectDB = async () => {
    try {
        const db = await open({
            filename: process.env.DATABASE_FILE || './database.db',
            driver: sqlite3.Database
        });
        
        console.log("SQLite Database Connected Successfully...");

        // 1. Create Rooms Table with live housekeeping statuses
        await db.exec(`
            CREATE TABLE IF NOT EXISTS rooms (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                type TEXT NOT NULL,
                pricePerNight REAL NOT NULL,
                amenities TEXT NOT NULL,
                image TEXT NOT NULL,
                status TEXT DEFAULT 'Available'
            )
        `);

        // 2. Create Users/Clients Table
        await db.exec(`
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                firstName TEXT NOT NULL,
                lastName TEXT NOT NULL,
                phoneNumber TEXT UNIQUE NOT NULL,
                email TEXT,
                password TEXT NOT NULL
            )
        `);

        // 3. Create Bookings Table linked to users and rooms
        await db.exec(`
            CREATE TABLE IF NOT EXISTS bookings (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                userId INTEGER,
                roomId INTEGER,
                guestName TEXT NOT NULL,
                checkInDate TEXT NOT NULL,
                checkOutDate TEXT NOT NULL,
                totalPrice REAL NOT NULL,
                FOREIGN KEY (userId) REFERENCES users(id),
                FOREIGN KEY (roomId) REFERENCES rooms(id)
            )
        `);

        // 4. Create Hotel Amenities Price Catalog
        await db.exec(`
            CREATE TABLE IF NOT EXISTS hotel_amenities (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT UNIQUE NOT NULL,
                price REAL NOT NULL
            )
        `);

        // 5. Create Booking Amenities Bill Mapping Table
        await db.exec(`
            CREATE TABLE IF NOT EXISTS booking_amenities (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                bookingId INTEGER,
                amenityId INTEGER,
                quantity INTEGER DEFAULT 1,
                orderTime TEXT NOT NULL,
                FOREIGN KEY (bookingId) REFERENCES bookings(id),
                FOREIGN KEY (amenityId) REFERENCES hotel_amenities(id)
            )
        `);

        return db;
    } catch (error) {
        console.error("Database initialization failed:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;