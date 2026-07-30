import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Login({ setCurrentUser }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleLogin = () => {
    axios.post('http://localhost:8080/api/login', { email, password })
      .then((response) => {
        if (response.data) {
          setCurrentUser(response.data)
          alert('Login successful!')
          navigate('/portfolio')
        } else {
          alert('Invalid email or password')
        }
      })
      .catch((error) => {
        console.error(error)
        alert('Login failed')
      })
  }

  return (
    <div style={{ padding: '20px', maxWidth: '400px' }}>
      <h2>Login</h2>
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ display: 'block', margin: '10px 0', padding: '8px', width: '100%' }} />
      <input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ display: 'block', margin: '10px 0', padding: '8px', width: '100%' }} />
      <button onClick={handleLogin} style={{ padding: '10px 20px' }}>Login</button>
    </div>
  )
}

export default Login
