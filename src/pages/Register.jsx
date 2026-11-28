
import React, { useState } from 'react'
import { Link } from 'react-router'
import '../CSS/Register.css'

const Register = () => {

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Handle Form Submit
  const handleSubmit = (e) => {
    e.preventDefault()

    setError('')
    setSuccess('')

    if (!name || !email || !password || !confirmPassword) {
      setError('Please fill in all fields')
      return
    }

    if (!email.includes('@') || !email.includes('.')) {
      setError('Please enter a valid email address')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setSuccess('Registration completed successfully!')

    setName('')
    setEmail('')
    setPassword('')
    setConfirmPassword('')
  }

  return (
    <div className="register-page">

      <div className="register-container">

        {/* Register Header */}
        <div className="register-header">
          <h1>Create Account</h1>
          <p>Register to get started</p>
        </div>

        {/* Register Form */}
        <form className="register-form" onSubmit={handleSubmit}>

          {/* Full Name */}
          <div className="register-input-group">
            <label>Full Name</label>

            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {/* Email */}
          <div className="register-input-group">
            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Password */}
          <div className="register-input-group">
            <label>Password</label>

            <div className="register-password-wrapper">

              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                type="button"
                className="register-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>

            </div>
          </div>

          {/* Confirm Password */}
          <div className="register-input-group">
            <label>Confirm Password</label>

            <div className="register-password-wrapper">

              <input
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />

              <button
                type="button"
                className="register-password-toggle"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
              >
                {showConfirmPassword ? 'Hide' : 'Show'}
              </button>

            </div>
          </div>

          {/* Error Message */}
          {error && (
            <p className="register-error">{error}</p>
          )}

          {/* Success Message */}
          {success && (
            <p className="register-success">{success}</p>
          )}

          {/* Register Button */}
          <button type="submit" className="register-button">
            Create Account
          </button>

        </form>

        {/* Login Link */}
        <div className="register-footer">
          <p>
            Already have an account?
            <Link to="/Login"> Login Now</Link>
          </p>
        </div>

      </div>

    </div>
  )
}

export default Register
