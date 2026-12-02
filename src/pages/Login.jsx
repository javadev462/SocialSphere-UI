
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../service/api'

function Login() {

  // Store user input.
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')

  // Handle loading and error/success messages.
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    // Prevent browser page refresh.
    event.preventDefault()

    setLoading(true)
    setMessage('')

    try {
      // Backend expects email and password fields.
const response = await api.post('/api/v1/auth/login', {
  email: identifier,
  password
})

      console.log('Login API Response:', response.data)

      // Save JWT access token for future protected API requests.
      localStorage.setItem('accessToken', response.data.accessToken)

      // Call protected profile API.
     // Axios interceptor will automatically attach the JWT token.
    const profileResponse = await api.get('/api/v1/users/profile')

    // Print logged-in user's profile in browser console.
    console.log('My Profile:', profileResponse.data)

      setMessage(response.data.message || 'Login successful!')

      // Redirect after successful login.
      navigate('/')

    } catch (error) {
      console.error('Login Error:', error)
      console.log('Backend Response:', error.response?.data)

      setMessage(
        error.response?.data?.message ||
        'Invalid credentials. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">

        <h1 className="logo">SocialSphere</h1>

        <p className="tagline">
          Connect with people around you.
        </p>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Email or username"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Log in'}
          </button>

        </form>

        {message && <p>{message}</p>}

        <div className="divider">
          <span>OR</span>
        </div>

        <a href="#" className="forgot-password">
          Forgot password?
        </a>

      </div>

      <div className="signup-card">
        Don't have an account?
        <Link to="/register">Sign up</Link>
      </div>

    </div>
  )
}

export default Login
