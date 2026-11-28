
import React from 'react'
import { Link } from 'react-router'
import '../CSS/Home.css'

const Home = () => {
  return (
    <div className="home-page">

      {/* Hero Section */}
      <div className="home-container">

        <div className="home-content">

          <h1>
            Welcome to <span>React Project</span>
          </h1>

          <p>
            Manage your account easily and securely.
            Create an account or login to explore
            your personal dashboard.
          </p>

          {/* Home Buttons */}
          <div className="home-buttons">

            <Link to="/Login" className="home-login-btn">
              Login Now
            </Link>

            <Link to="/Register" className="home-register-btn">
              Create Account
            </Link>

          </div>

        </div>

      </div>

      {/* Features Section */}
      <div className="home-features">

        <h2>Why Choose Us?</h2>

        <div className="features-container">

          <div className="feature-card">
            <h3>Easy Login</h3>
            <p>
              Login to your account easily
              using your email and password.
            </p>
          </div>

          <div className="feature-card">
            <h3>Quick Registration</h3>
            <p>
              Create your account with a
              simple registration process.
            </p>
          </div>

          <div className="feature-card">
            <h3>Manage Profile</h3>
            <p>
              View and manage your personal
              account information.
            </p>
          </div>

        </div>

      </div>

    </div>
  )
}

export default Home
