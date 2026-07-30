import { useState, useEffect } from 'react'
import axios from 'axios'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import StockCard from './components/StockCard'
import Register from './components/Register'
import Login from './components/Login'
import Portfolio from './components/Portfolio'
import Transactions from './components/Transactions'
import Dashboard from './components/Dashboard'
function Home() {
  const [stockList, setStockList] = useState([])
  useEffect(() => {
    axios.get('http://localhost:8080/api/stocks')
      .then((response) => setStockList(response.data))
      .catch((error) => console.error('Error fetching stocks:', error))
  }, [])
  return (
    <div>
      <p style={{ padding: '10px' }}>Welcome! This platform will let you register, view stocks, trade, and track your portfolio.</p>
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {stockList.map((stock) => (
          <StockCard key={stock.id} name={stock.name} price={stock.price} />
        ))}
      </div>
    </div>
  )
}
function App() {
  const [currentUser, setCurrentUser] = useState(null)
  return (
    <Router>
      <Navbar currentUser={currentUser} setCurrentUser={setCurrentUser} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login setCurrentUser={setCurrentUser} />} />
        <Route path="/portfolio" element={<Portfolio currentUser={currentUser} />} />
        <Route path="/transactions" element={<Transactions currentUser={currentUser} />} />
        <Route path="/dashboard" element={<Dashboard currentUser={currentUser} />} />
      </Routes>
    </Router>
  )
}
export default App
