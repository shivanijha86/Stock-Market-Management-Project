import { Link } from 'react-router-dom'
function Navbar({ currentUser, setCurrentUser }) {
  const handleLogout = () => {
    setCurrentUser(null)
  }
  return (
    <nav style={{ padding: '15px', backgroundColor: '#222', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <h2 style={{ margin: 0 }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Stock Market Management System</Link>
      </h2>
      <div>
        <Link to="/" style={{ color: 'white', margin: '0 10px' }}>Home</Link>
        {currentUser ? (
          <>
            <Link to="/portfolio" style={{ color: 'white', margin: '0 10px' }}>Portfolio</Link>
            <Link to="/transactions" style={{ color: 'white', margin: '0 10px' }}>Transactions</Link>
            <Link to="/dashboard" style={{ color: 'white', margin: '0 10px' }}>Dashboard</Link>
            <span style={{ margin: '0 10px' }}>Hi, {currentUser.username}</span>
            <button onClick={handleLogout} style={{ padding: '5px 10px' }}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ color: 'white', margin: '0 10px' }}>Login</Link>
            <Link to="/register" style={{ color: 'white', margin: '0 10px' }}>Register</Link>
          </>
        )}
      </div>
    </nav>
  )
}
export default Navbar
