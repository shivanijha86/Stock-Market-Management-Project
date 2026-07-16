import Navbar from './components/Navbar'
import StockCard from './components/StockCard'

const stockList = [
  { id: 1, name: 'Apple', price: 150 },
  { id: 2, name: 'Tesla', price: 700 },
  { id: 3, name: 'Google', price: 2800 },
  { id: 4, name: 'Amazon', price: 3400 },
  { id: 5, name: 'Microsoft', price: 310 },
]

function App() {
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