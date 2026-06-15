const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

connectDB().then((db) => {
    app.use('/api/rooms', require('./routes/roomRoutes')(db));
    app.use('/api/auth', require('./routes/authRoutes')(db));
    app.use('/api/bookings', require('./routes/bookingRoutes')(db));
    app.use('/api/pms', require('./routes/pmsRoutes')(db));
    app.use('/api/pms', require('./routes/pmsRoutes')(db));
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`Server running with SQLite on port ${PORT}`));
}).catch(err => {
    console.error("Server failure:", err);
});