import { useState, useEffect } from 'react'
import axios from 'axios'

function Portfolio({ currentUser }) {
  const [portfolio, setPortfolio] = useState([])
  const [stocks, setStocks] = useState([])
  const [selectedStock, setSelectedStock] = useState('')
  const [quantity, setQuantity] = useState(1)

  const loadPortfolio = () => {
    if (currentUser) {
      axios.get(`http://localhost:8080/api/portfolio/${currentUser.id}`)
        .then((response) => setPortfolio(response.data))
        .catch((error) => console.error(error))
    }
  }

  useEffect(() => {
    axios.get('http://localhost:8080/api/stocks')
      .then((response) => setStocks(response.data))
      .catch((error) => console.error(error))
    loadPortfolio()
  }, [currentUser])

  const handleBuy = () => {
    const stock = stocks.find((s) => s.name === selectedStock)
    if (!stock) {
      alert('Select a stock')
      return
    }
    axios.post('http://localhost:8080/api/buy', {
      userId: currentUser.id,
      stockName: stock.name,
      quantity: parseInt(quantity),
      buyPrice: stock.price
    }).then(() => {
      alert('Bought successfully')
      loadPortfolio()
    }).catch((error) => console.error(error))
  }

  const handleSell = () => {
    const stock = stocks.find((s) => s.name === selectedStock)
    if (!stock) {
      alert('Select a stock')
      return
    }
    axios.post('http://localhost:8080/api/sell', {
      userId: currentUser.id,
      stockName: stock.name,
      quantity: parseInt(quantity),
      buyPrice: stock.price
    }).then((response) => {
      alert(response.data)
      loadPortfolio()
    }).catch((error) => console.error(error))
  }

  if (!currentUser) {
    return <div style={{ padding: '20px' }}>Please login first.</div>
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>Welcome, {currentUser.username}</h2>

      <h3>Buy / Sell Stocks</h3>
      <select value={selectedStock} onChange={(e) => setSelectedStock(e.target.value)} style={{ padding: '8px', marginRight: '10px' }}>
        <option value="">Select Stock</option>
        {stocks.map((s) => (
          <option key={s.id} value={s.name}>{s.name} - ${s.price}</option>
        ))}
      </select>
      <input type="number" value={quantity} onChange={(e) => setQuantity(e.target.value)} min="1" style={{ padding: '8px', width: '80px', marginRight: '10px' }} />
      <button onClick={handleBuy} style={{ padding: '8px 16px', marginRight: '10px' }}>Buy</button>
      <button onClick={handleSell} style={{ padding: '8px 16px' }}>Sell</button>

      <h3 style={{ marginTop: '30px' }}>Your Portfolio</h3>
      <table style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th style={{ border: '1px solid gray', padding: '8px' }}>Stock</th>
            <th style={{ border: '1px solid gray', padding: '8px' }}>Quantity</th>
            <th style={{ border: '1px solid gray', padding: '8px' }}>Avg Buy Price</th>
          </tr>
        </thead>
        <tbody>
          {portfolio.map((p) => (
            <tr key={p.id}>
              <td style={{ border: '1px solid gray', padding: '8px' }}>{p.stockName}</td>
              <td style={{ border: '1px solid gray', padding: '8px' }}>{p.quantity}</td>
              <td style={{ border: '1px solid gray', padding: '8px' }}>${p.buyPrice.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Portfolio
