// frontend/src/App.jsx
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import RoomDetails from './pages/RoomDetails';
import BookingPage from './pages/BookingPage';
import LiveTracking from './pages/LiveTracking';
import AmenityBilling from './pages/AmenityBilling';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [currentUser, setCurrentUser] = useState(null);

  return (
    <Router>
      <div>
        <Navbar user={currentUser} setUser={setCurrentUser} />
        
        <Routes>
          {/* Client Public Web Space */}
          <Route path="/" element={<Home />} />
          <Route path="/room/:id" element={<RoomDetails />} />
          <Route path="/book/:id" element={<BookingPage user={currentUser} />} />
          
          {/* Administration Office Desks Paths */}
          <Route path="/internal/tracking" element={<LiveTracking />} />
          <Route path="/internal/billing" element={<AmenityBilling />} />
          <Route path="/internal/tracking" element={<LiveTracking user={currentUser} />} />
        </Routes>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;