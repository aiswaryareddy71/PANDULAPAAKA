const express = require('express');
const router = express.Router();

module.exports = (db) => {
    // Register account
    router.post('/register', async (req, res) => {
        const { firstName, lastName, phoneNumber, email, password, confirmPassword } = req.body;
        if (!firstName || !lastName || !phoneNumber || !password) {
            return res.status(400).json({ message: "Please fill out all required fields." });
        }
        if (password !== confirmPassword) {
            return res.status(400).json({ message: "Passwords do not match." });
        }
        try {
            const existingUser = await db.get('SELECT * FROM users WHERE phoneNumber = ?', [phoneNumber]);
            if (existingUser) {
                return res.status(400).json({ message: "An account with this phone number already exists." });
            }
            await db.run(
                `INSERT INTO users (firstName, lastName, phoneNumber, email, password) VALUES (?, ?, ?, ?, ?)`,
                [firstName, lastName, phoneNumber, email || null, password]
            );
            res.status(201).json({ message: "Registration successful! Please login." });
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    });

    // Login account validation
  // Updated Login Route inside backend/routes/authRoutes.js
    router.post('/login', async (req, res) => {
        const { phoneNumber, username, password, isStaffLogin } = req.body;

        try {
            let user;

            if (isStaffLogin) {
                // If it's a staff login attempt, query the staff table by username
                user = await db.get('SELECT * FROM staff WHERE username = ?', [username]);
                
                if (!user || user.password !== password) {
                    return res.status(401).json({ message: "Invalid internal staff credentials." });
                }

                return res.json({
                    message: "Staff authorization successful!",
                    user: { id: user.id, username: user.username, role: user.role, isStaff: true }
                });
            } else {
                // Standard public client login sequence via phone number
                user = await db.get('SELECT * FROM users WHERE phoneNumber = ?', [phoneNumber]);
                
                if (!user || user.password !== password) {
                    return res.status(401).json({ message: "Invalid client phone number or password." });
                }

                return res.json({
                    message: "Guest login successful!",
                    user: { id: user.id, firstName: user.firstName, lastName: user.lastName, role: 'Guest', isStaff: false }
                });
            }
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    });

    // Helper Route to create initial staff accounts
    router.get('/seed-staff', async (req, res) => {
        try {
            await db.exec('DELETE FROM staff');
            await db.run("INSERT INTO staff (username, password, role) VALUES ('receptionist1', 'pass123', 'Staff')");
            await db.run("INSERT INTO staff (username, password, role) VALUES ('admin1', 'admin789', 'Admin')");
            res.status(201).json({ message: "Staff login credentials seeded successfully into database!" });
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    });

    return router;
};