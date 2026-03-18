import React from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css';

const Navbar = () => {
  const token = localStorage.getItem('token')
  
  return (
    <div className='navbar-container'>
      <nav className='navbar'>
        
        {/* LEFT SIDE (Dashboard if logged in) */}
        <ul className='navbar-left'>
          {token && (
            <li className='navbar-item'>
              <Link to="/user-dashboard" className='navbar-link'>
                User Dashboard
              </Link>
            </li>
          )}
        </ul>

        {/* RIGHT SIDE (Login/Register OR Logout) */}
        <ul className='navbar-right'>
          {!token ? (
            <>
              <li className='navbar-item'>
                <Link to="/register" className='navbar-link'>Register</Link>
              </li>
              <li className='navbar-item'>
                <Link to="/login" className='navbar-link'>Login</Link>
              </li>
            </>
          ) : (
            <li className='navbar-item'>
              <Link to="/" className='navbar-link logout-btn'>Logout</Link>
            </li>
          )}
        </ul>

      </nav>
    </div>
  )
}

export default Navbar
