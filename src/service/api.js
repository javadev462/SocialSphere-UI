
// Import axios to make HTTP requests.
import axios from 'axios'

// Create a reusable Axios instance.
const api = axios.create({

  // Spring Boot backend base URL.
  baseURL: 'http://localhost:8080',

  // Send request data in JSON format.
  headers: {
    'Content-Type': 'application/json'
  }
})

// Automatically attach JWT token to every API request.
api.interceptors.request.use((config) => {

  // Get JWT token saved during login.
  const token = localStorage.getItem('accessToken')

  // Add token to Authorization header.
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

// Export api as default so Register.jsx can import it.
export default api
