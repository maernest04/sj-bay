import React, { use } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Used for navigation
import { useAuth } from '../../contexts/AuthContext'; // Used for authentication state
import { useApp } from '../../contexts/AppContext'; // Used for global app state
import '../../styles/components/Header.css';

function Header() {
    // Destructure user and logout function from AuthContext
    const { user, logout } = useAuth();
    // Destructure favorites and cart from AppContext
    const { favorites, cart } = useApp();
    // Get history object for navigation
    const navigate = useNavigate();

    const handleLogout = async () => {
        logout();
        // Redirect to home page after logout
        navigate('/');
    };

    return (
        <header className="app-header">
            <Link to="/" className="logo-link">
                <h1>SJ-Bay</h1>
            </Link>
            <nav>
                {user ? (
                    <div className="user-nav">
                        <span>Welcome, {user.name}</span>
                        <Link to="/">Browse</Link>
                        <Link to="/favorites">Favorites ({favorites.length})</Link>
                        <Link to="/cart">Cart ({cart.length})</Link>
                        <Link to="/add-product">Add Product</Link>
                        <Link to="/profile">Profile</Link>
                        <button onClick={handleLogout} className="logout-button">Logout</button>
                    </div>
                ) : (
                    <div className="guest-nav">
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </div>
                )}
            </nav>
        </header>
    );
}

export default Header;