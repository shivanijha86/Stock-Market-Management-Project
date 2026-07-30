import { useState, useEffect } from 'react'
import axios from 'axios'

function Transactions({ currentUser }) {
  const [transactions, setTransactions] = useState([])

  useEffect(() => {
    if (currentUser) {
      axios.get(`http://localhost:8080/api/transactions/${currentUser.id}`)
        .then((response) => setTransactions(response.data))
        .catch((error) => console.error(error))
    }
  }, [currentUser])

  if (!currentUser) {
    return <div style={{ padding: '20px' }}>Please login first.</div>
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>Transaction History</h2>
      <table style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th style={{ border: '1px solid gray', padding: '8px' }}>Stock</th>
            <th style={{ border: '1px solid gray', padding: '8px' }}>Type</th>
            <th style={{ border: '1px solid gray', padding: '8px' }}>Quantity</th>
            <th style={{ border: '1px solid gray', padding: '8px' }}>Price</th>
            <th style={{ border: '1px solid gray', padding: '8px' }}>Date</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t.id}>
              <td style={{ border: '1px solid gray', padding: '8px' }}>{t.stockName}</td>
              <td style={{ border: '1px solid gray', padding: '8px' }}>{t.type}</td>
              <td style={{ border: '1px solid gray', padding: '8px' }}>{t.quantity}</td>
              <td style={{ border: '1px solid gray', padding: '8px' }}>${t.price.toFixed(2)}</td>
              <td style={{ border: '1px solid gray', padding: '8px' }}>{t.dateTime}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Transactions
