function StockCard(props) {
  return (
    <div style={{ border: '1px solid gray', padding: '10px', margin: '10px', borderRadius: '8px', width: '200px' }}>
      <h3>{props.name}</h3>
      <p>Price: ${props.price}</p>
    </div>
  )
}

export default StockCard