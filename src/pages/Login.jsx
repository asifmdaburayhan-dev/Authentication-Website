
import React, { useState } from 'react'
import { Link } from 'react-router'
import '../CSS/Login.css'

const Login = () => {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  // Handle Form Submit
  const handleSubmit = (e) => {
    e.preventDefault()

    if (!email || !password) {
      setError('Please fill in all fields')
      return
    }

    if (!email.includes('@')) {
      setError('Please enter a valid email address')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setError('')

    alert('Login form submitted successfully!')
  }

  return (
    <div className="login-page">

      <div className="login-container">

        {/* Login Header */}
        <div className="login-header">
          <h1>Welcome Back!</h1>
          <p>Login to your account</p>
        </div>

        {/* Login Form */}
        <form className="login-form" onSubmit={handleSubmit}>

          {/* Email Field */}
          <div className="login-input-group">
            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Password Field */}
          <div className="login-input-group">
            <label>Password</label>

            <div className="password-wrapper">

              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>

            </div>
          </div>

          {/* Remember & Forgot Password */}
          <div className="login-options">

            <label className="remember-label">
              <input type="checkbox" />
              Remember Me
            </label>

            <Link to="/ForgotPassword">
              Forgot Password?
            </Link>

          </div>

          {/* Error Message */}
          {error && (
            <p className="login-error">{error}</p>
          )}

          {/* Login Button */}
          <button type="submit" className="login-button">
            Login
          </button>

        </form>

        {/* Register Link */}
        <div className="login-footer">
          <p>
            Don't have an account?
            <Link to="/Register"> Create Account</Link>
          </p>
        </div>

      </div>

    </div>
  )
}

export default Login
