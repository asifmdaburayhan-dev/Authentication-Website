
import React, { useState } from 'react'
import { Link } from 'react-router'
import '../CSS/ForgotPassword.css'

const ForgotPassword = () => {

  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Handle Form Submit
  const handleSubmit = (e) => {
    e.preventDefault()

    setError('')
    setSuccess('')

    if (!email) {
      setError('Please enter your email address')
      return
    }

    if (!email.includes('@') || !email.includes('.')) {
      setError('Please enter a valid email address')
      return
    }

    setSuccess(
      'Password reset request submitted successfully!'
    )

    setEmail('')
  }

  return (
    <div className="forgot-page">

      <div className="forgot-container">

        {/* Forgot Password Header */}
        <div className="forgot-header">

          <h1>Forgot Password?</h1>

          <p>
            Don't worry! Enter your email address
            to reset your password.
          </p>

        </div>

        {/* Forgot Password Form */}
        <form
          className="forgot-form"
          onSubmit={handleSubmit}
        >

          {/* Email Field */}
          <div className="forgot-input-group">

            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

          </div>

          {/* Error Message */}
          {error && (
            <p className="forgot-error">
              {error}
            </p>
          )}

          {/* Success Message */}
          {success && (
            <p className="forgot-success">
              {success}
            </p>
          )}

          {/* Reset Password Button */}
          <button
            type="submit"
            className="forgot-button"
          >
            Reset Password
          </button>

        </form>

        {/* Back to Login */}
        <div className="forgot-footer">

          <Link to="/Login">
            ← Back to Login
          </Link>

        </div>

      </div>

    </div>
  )
}

export default ForgotPassword
