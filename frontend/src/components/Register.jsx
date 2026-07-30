import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Register() {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleRegister = () => {
    axios.post('http://localhost:8080/api/register', { username, email, password })
      .then(() => {
        alert('Registration successful! Please login.')
        navigate('/login')
      })
      .catch((error) => {
        console.error(error)
        alert('Registration failed')
      })
  }

  return (
    <div style={{ padding: '20px', maxWidth: '400px' }}>
      <h2>Register</h2>
      <input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} style={{ display: 'block', margin: '10px 0', padding: '8px', width: '100%' }} />
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ display: 'block', margin: '10px 0', padding: '8px', width: '100%' }} />
      <input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ display: 'block', margin: '10px 0', padding: '8px', width: '100%' }} />
      <button onClick={handleRegister} style={{ padding: '10px 20px' }}>Register</button>
    </div>
  )
}

export default Register
