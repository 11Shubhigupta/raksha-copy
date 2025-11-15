import React from 'react';
import { Link } from 'react-router-dom';
import { Shield } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ user, logout }) => {
  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* Left side */}
        <div className="navbar-left">
          <Link to="/" className="navbar-brand">
            <Shield size={24} />
            <span>Raksha</span>
          </Link>
          {user && <Link to="/dashboard" className="nav-link">Dashboard</Link>}
        </div>

        {/* Center */}
        {user && <div className="navbar-center">Welcome, {user.name}</div>}

        {/* Right side */}
        <div className="navbar-right">
          {user ? (
            <button onClick={logout} className="logout-btn">Logout</button>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="signup-btn">Register</Link>
            </>
          )}
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
