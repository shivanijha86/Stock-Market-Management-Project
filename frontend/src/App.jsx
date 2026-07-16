import Navbar from './components/Navbar'
import StockCard from './components/StockCard'

function App() {
  return (
    <div>
      <Navbar />
      <p>Welcome! This platform will let you register, view stocks, trade, and track your portfolio.</p>

      <div style={{ display: 'flex' }}>
        <StockCard name="Apple" price={150} />
        <StockCard name="Tesla" price={700} />
        <StockCard name="Google" price={2800} />
      </div>
    </div>
  )
}

export default App