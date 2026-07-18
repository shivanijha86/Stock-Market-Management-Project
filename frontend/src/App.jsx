import { useState, useEffect } from 'react'
import axios from 'axios'
import Navbar from './components/Navbar'
import StockCard from './components/StockCard'

function App() {
  const [stockList, setStockList] = useState([])

  useEffect(() => {
    axios.get('http://localhost:8080/api/stocks')
      .then((response) => {
        setStockList(response.data)
      })
      .catch((error) => {
        console.error('Error fetching stocks:', error)
      })
  }, [])

  return (
    <div>
      <Navbar />
      <p>Welcome! This platform will let you register, view stocks, trade, and track your portfolio.</p>

      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {stockList.map((stock) => (
          <StockCard key={stock.id} name={stock.name} price={stock.price} />
        ))}
      </div>
    </div>
  )
}

export default App