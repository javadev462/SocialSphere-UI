
// useState manages form values and API response messages.
import { useState } from 'react'
import { Link } from 'react-router-dom'

// Import the configured Axios instance.
import api from '../service/api'

function Register() {

  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [pwd, setPwd] = useState('')

  // Store success or error messages received during registration.
  const [message, setMessage] = useState('')

  // Track whether the registration API request is running.
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    // Prevent the browser from refreshing the page.
    event.preventDefault()

    // Clear the previous response message.
    setMessage('')

    // Prepare JSON matching the Spring Boot Request record.
    const registerData = {
      username: username,
      email: email,
      password: pwd
    }

    try {
      // Show loading state while the backend processes the request.
      setLoading(true)

      // Check whether execution reaches the API call.
      console.log('Calling Register API...')

      // Send POST request to Spring Boot registration endpoint.
      const response = await api.post(
        '/api/v1/auth/register',
        registerData
      )

      // Print the response received from backend.
console.log('API Response:', response.data)

      // Display the success message returned by the backend.
      setMessage(response.data.message || 'Registration successful!')

      // Clear the form after successful registration.
      setUsername('')
      setEmail('')
      setPwd('')

    } 
    catch (error) {
    // Log complete backend error details in browser console.
    console.error("Registration Error:", error);

    // HTTP status code, for example 400, 403, 409, 500.
    console.log("Status:", error.response?.status);

    // Actual response returned by Spring Boot.
    console.log("Backend Response:", error.response?.data);

    // Error message from Axios or browser.
    console.log("Error Message:", error.message);

    setMessage(
        error.response?.data?.message ||
        error.message ||
        "Registration failed!"
    );
}
    finally {

      // Stop the loading state whether request succeeds or fails.
      setLoading(false)
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">

        <h1 className="logo">SocialSphere</h1>

        <p className="tagline">
          Sign up to connect with your friends.
        </p>

        <form onSubmit={handleSubmit}>

          {/* Controlled username input */}
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            required
          />

          {/* Controlled email input */}
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          {/* Controlled password input */}
          <input
            type="password"
            placeholder="Password"
            value={pwd}
            onChange={(event) => setPwd(event.target.value)}
            required
          />

          {/* Disable button while registration request is running */}
          <button type="submit" disabled={loading}>
            {loading ? 'Creating account...' : 'Sign up'}
          </button>

        </form>

        {/* Display backend success or error response */}
        {message && <p>{message}</p>}

        <p className="tagline">
          By signing up, you agree to our Terms and Privacy Policy.
        </p>

      </div>

      <div className="signup-card">
        Already have an account?
        <Link to="/login">Log in</Link>
      </div>
    </div>
  )
}

export default Register
