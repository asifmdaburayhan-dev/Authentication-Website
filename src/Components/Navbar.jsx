
import React from 'react'
import '../CSS/Navbar.css'
import { NavLink } from 'react-router'

const Navbar = () => {
  return (
    <div className="navbar">

      {/* Website Logo */}
      <div className="navbar-logo">
        <h2>Auth<span>Website</span></h2>
      </div>

      {/* Navigation Links */}
      <div className="navbar-links">

        <NavLink to="/" className="nav-link">
          Home
        </NavLink>

        <NavLink to="/Login" className="nav-link">
          Login
        </NavLink>

        <NavLink to="/Register" className="nav-link">
          Register
        </NavLink>

        <NavLink to="/UserProfile" className="nav-link">
          Profile
        </NavLink>

      </div>

    </div>
  )
}

export default Navbar
