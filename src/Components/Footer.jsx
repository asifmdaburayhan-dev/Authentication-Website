
import React from 'react'
import '../CSS/Footer.css'

const Footer = () => {
  return (
    <footer className="footer">

      {/* Footer Main Content */}
      <div className="footer-container">

        {/* Website Information */}
        <div className="footer-about">
          <h2>Auth<span>Website</span></h2>

          <p>
            A simple and secure way to manage your
            account and access your personal information.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>

          <a href="/">Home</a>
          <a href="/Login">Login</a>
          <a href="/Register">Register</a>
        </div>

        {/* Account Links */}
        <div className="footer-account">
          <h3>Account</h3>

          <a href="/UserProfile">My Profile</a>
          <a href="/ForgotPassword">Forgot Password</a>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>
          © 2026 AuthWebsite. All Rights Reserved.
        </p>
      </div>

    </footer>
  )
}

export default Footer
