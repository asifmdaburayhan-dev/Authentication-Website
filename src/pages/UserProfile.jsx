
import React from 'react'
import { useNavigate } from 'react-router'
import '../CSS/UserProfile.css'
import Logo from '../assets/Logo.png'

const UserProfile = () => {

  const navigate = useNavigate()

  // Demo User Information
  const user = {
    name: 'Md Abu Rayhan Asif',
    email: 'rayhan10@gmail.com',
    phone: '+880 1731471431',
    role: 'Regular User',
    status: 'Active',
    joined: 'November 2026'
  }

  // Handle Logout
  const handleLogout = () => {
    navigate('/Login')
  }

  return (
    <div className="profile-page">

      <div className="profile-container">

        {/* Profile Header */}
        <div className="profile-header">
          <h1>My Profile</h1>
          <p>Manage your personal account information</p>
        </div>

        {/* Profile Card */}
        <div className="profile-card">

          {/* Profile Image */}
          <div className="profile-image">
            <img src={Logo} alt="" className='logophoto' />
          </div>

          <h2>{user.name}</h2>

          <p className="profile-email">
            {user.email}
          </p>

          <span className="profile-badge">
            {user.role}
          </span>

        </div>

        {/* Personal Information */}
        <div className="profile-information">

          <h3>Personal Information</h3>

          <div className="profile-details">

            <div className="profile-item">
              <label>Full Name</label>
              <p>{user.name}</p>
            </div>

            <div className="profile-item">
              <label>Email Address</label>
              <p>{user.email}</p>
            </div>

            <div className="profile-item">
              <label>Phone Number</label>
              <p>{user.phone}</p>
            </div>

            <div className="profile-item">
              <label>Account Type</label>
              <p>{user.role}</p>
            </div>

            <div className="profile-item">
              <label>Account Status</label>
              <p className="profile-status">
                {user.status}
              </p>
            </div>

            <div className="profile-item">
              <label>Member Since</label>
              <p>{user.joined}</p>
            </div>

          </div>

          {/* Logout Button */}
          <div className="profile-actions">

            <button
              className="profile-logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>

          </div>

        </div>

      </div>

    </div>
  )
}

export default UserProfile
