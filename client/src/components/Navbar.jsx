import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FaMoon, FaSun } from 'react-icons/fa';

const Navbar = ({ toggleTheme, theme }) => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Nexus</Link>
            <div className="nav-links">
                <button onClick={toggleTheme} className="btn-outline" style={{ border: 'none', padding: '0.5rem' }}>
                    {theme === 'light' ? <FaMoon size={20} /> : <FaSun size={20} />}
                </button>
                <Link to="/">Home</Link>
                {user ? (
                    <>
                        <Link to="/create-blog">Write a Blog</Link>
                        <Link to="/profile">Profile</Link>
                        <button onClick={handleLogout} className="btn">Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/signup" className="btn">Sign Up</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
