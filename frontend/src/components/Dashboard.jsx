import { useEffect, useState } from "react"

function Dashboard({ currentUser }) {
  const [data, setData] = useState(null)

  useEffect(() => {
    fetch(`http://localhost:8080/api/dashboard/${currentUser.id}`)
      .then(res => res.json())
      .then(setData)
  }, [currentUser])

  if (!data) return <p style={{ textAlign: "center" }}>Loading...</p>

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>Profit / Loss Dashboard</h1>
      <div style={{ textAlign: "center", margin: "20px" }}>
        <h3>Realized P/L: <span style={{ color: data.totalRealizedPL >= 0 ? "lightgreen" : "salmon" }}>${data.totalRealizedPL.toFixed(2)}</span></h3>
        <h3>Unrealized P/L: <span style={{ color: data.totalUnrealizedPL >= 0 ? "lightgreen" : "salmon" }}>${data.totalUnrealizedPL.toFixed(2)}</span></h3>
        <h2>Total P/L: <span style={{ color: data.totalPL >= 0 ? "lightgreen" : "salmon" }}>${data.totalPL.toFixed(2)}</span></h2>
      </div>
      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "20px" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #444", padding: "10px" }}>Stock</th>
            <th style={{ border: "1px solid #444", padding: "10px" }}>Quantity</th>
            <th style={{ border: "1px solid #444", padding: "10px" }}>Avg Buy Price</th>
            <th style={{ border: "1px solid #444", padding: "10px" }}>Current Price</th>
            <th style={{ border: "1px solid #444", padding: "10px" }}>Unrealized P/L</th>
          </tr>
        </thead>
        <tbody>
          {data.holdings.map((h, i) => (
            <tr key={i}>
              <td style={{ border: "1px solid #444", padding: "10px", textAlign: "center" }}>{h.stockName}</td>
              <td style={{ border: "1px solid #444", padding: "10px", textAlign: "center" }}>{h.quantity}</td>
              <td style={{ border: "1px solid #444", padding: "10px", textAlign: "center" }}>${h.avgBuyPrice.toFixed(2)}</td>
              <td style={{ border: "1px solid #444", padding: "10px", textAlign: "center" }}>${h.currentPrice.toFixed(2)}</td>
              <td style={{ border: "1px solid #444", padding: "10px", textAlign: "center", color: h.unrealizedPL >= 0 ? "lightgreen" : "salmon" }}>${h.unrealizedPL.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Dashboard
