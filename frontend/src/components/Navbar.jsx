// frontend/src/components/Navbar.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Navbar = ({ user, setUser }) => {
    const navigate = useNavigate();
    const [showLogin, setShowLogin] = useState(false);
    const [showRegister, setShowRegister] = useState(false);
    const [isStaffLogin, setIsStaffLogin] = useState(false); // Toggle tracking state

    const [loginData, setLoginData] = useState({ phoneNumber: '', username: '', password: '' });
    const [regData, setRegData] = useState({ firstName: '', lastName: '', phoneNumber: '', email: '', password: '', confirmPassword: '' });

    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = { ...loginData, isStaffLogin };
            const response = await axios.post('http://localhost:5000/api/auth/login', payload);
            
            alert(response.data.message);
            setUser(response.data.user);
            setShowLogin(false);

            // Automatically route staff directly to their desk portal view on successful login
            if (response.data.user.isStaff) {
                navigate('/internal/tracking');
            }
        } catch (err) { 
            alert(err.response?.data?.message || "Login authentication failed."); 
        }
    };

    const handleLogout = () => {
        setUser(null);
        alert("Logged out successfully.");
        navigate('/');
    };

    return (
        <>
            <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 5%', background: 'var(--primary)', color: '#fff', position: 'sticky', top: 0, zIndex: 1000 }}>
                <Link to="/" style={{ fontFamily: 'Playfair Display', fontSize: '1.6rem', fontWeight: 'bold', color: 'var(--accent)', textDecoration: 'none' }}>PANDULAPAKA</Link>
                
                <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                    {/* ONLY DISPLAY FRONTDESK PORTAL LINK IF AN AUTHENTICATED STAFF MEMBER IS LOGGED IN */}
                    {user && user.isStaff && (
                        <Link to="/internal/tracking" style={{ color: 'var(--accent)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 'bold', borderRight: '1px solid #FFF', paddingRight: '20px' }}>
                            💼 FrontDesk Portal Panel ({user.role})
                        </Link>
                    )}
                    
                    {user ? (
                        <>
                            <span style={{ color: '#FFF', fontWeight: '600' }}>Logged in: {user.firstName || user.username}</span>
                            <button onClick={handleLogout} style={{ background: 'transparent', color: '#fff', border: '1px solid #fff', padding: '6px 12px', cursor: 'pointer' }}>Logout</button>
                        </>
                    ) : (
                        <>
                            <button onClick={() => { setIsStaffLogin(false); setShowLogin(true); }} style={{ background: 'transparent', color: '#fff', border: '1px solid #fff', padding: '8px 16px', cursor: 'pointer' }}>Login</button>
                            <button onClick={() => setShowRegister(true)} className="btn-gold" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>Register</button>
                        </>
                    )}
                </div>
            </nav>

            {/* LOGIN POPUP WITH STAFF INTERFACE TOGGLE */}
            {showLogin && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', borderBottom: '1px solid #ddd', paddingBottom: '10px' }}>
                            <button onClick={() => setIsStaffLogin(false)} style={{ background: 'none', border: 'none', color: !isStaffLogin ? 'var(--primary)' : '#aaa', fontWeight: !isStaffLogin ? 'bold' : 'normal', cursor: 'pointer' }}>Guest Login</button>
                            <button onClick={() => setIsStaffLogin(true)} style={{ background: 'none', border: 'none', color: isStaffLogin ? 'var(--primary)' : '#aaa', fontWeight: isStaffLogin ? 'bold' : 'normal', cursor: 'pointer' }}>Staff Portal</button>
                        </div>

                        <h3>{isStaffLogin ? "Internal Staff Sign-In" : "Guest Login"}</h3>
                        <form onSubmit={handleLoginSubmit}>
                            {isStaffLogin ? (
                                <div className="modal-form-group"><label>Corporate Username</label><input type="text" required value={loginData.username} onChange={e => setLoginData({...loginData, username: e.target.value})} /></div>
                            ) : (
                                <div className="modal-form-group"><label>Phone Number</label><input type="text" required value={loginData.phoneNumber} onChange={e => setLoginData({...loginData, phoneNumber: e.target.value})} /></div>
                            )}
                            <div className="modal-form-group"><label>Password</label><input type="password" required value={loginData.password} onChange={e => setLoginData({...loginData, password: e.target.value})} /></div>
                            
                            <button type="submit" className="btn-gold" style={{ width: '100%', marginTop: '10px' }}>Authenticate</button>
                            <button type="button" onClick={() => setShowLogin(false)} style={{ width: '100%', marginTop: '5px', background: '#eee', border: 'none', padding: '10px', cursor:'pointer' }}>Cancel</button>
                        </form>
                    </div>
                </div>
            )}

            {/* REGISTER MODAL */}
            {showRegister && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h3 style={{color: 'var(--primary)', marginTop:0}}>Guest Registration</h3>
                        <form onSubmit={handleRegisterSubmit}>
                            <div className="modal-form-group"><label>First Name *</label><input type="text" required onChange={e => setRegData({...regData, firstName: e.target.value})} /></div>
                            <div className="modal-form-group"><label>Last Name *</label><input type="text" required onChange={e => setRegData({...regData, lastName: e.target.value})} /></div>
                            <div className="modal-form-group"><label>Phone Number *</label><input type="text" required onChange={e => setRegData({...regData, phoneNumber: e.target.value})} /></div>
                            <div className="modal-form-group"><label>Password *</label><input type="password" required onChange={e => setRegData({...regData, password: e.target.value})} /></div>
                            <div className="modal-form-group"><label>Confirm Password *</label><input type="password" required onChange={e => setRegData({...regData, confirmPassword: e.target.value})} /></div>
                            <button type="submit" className="btn-gold" style={{width:'100%'}}>Sign Up</button>
                            <button type="button" onClick={() => setShowRegister(false)} style={{width:'100%', marginTop:'5px', background:'#eee', border:'none', padding:'10px'}}>Cancel</button>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};

export default Navbar;