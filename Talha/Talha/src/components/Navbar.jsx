import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav style={{ backgroundColor: '#0d5c4a', display: 'flex', gap: '60px', padding: '20px 60px', alignItems: 'center' }}>
      <h2 style={{ color: 'yellow', fontFamily: 'monospace' }}>NAVBAAR</h2>
      <Link to="/" style={{ color: 'cyan', fontFamily: 'monospace', fontSize: '20px', textDecoration: 'none' }}>Home</Link>
      <Link to="/about" style={{ color: 'cyan', fontFamily: 'monospace', fontSize: '20px', textDecoration: 'none' }}>About</Link>
      <Link to="/contact" style={{ color: 'cyan', fontFamily: 'monospace', fontSize: '20px', textDecoration: 'none' }}>Contact</Link>
    </nav>
  )
}

export default Navbar
