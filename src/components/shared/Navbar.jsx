import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 30px', background: '#fff', borderBottom: '1px solid #eee' }}>
      
      {/* Logo + Name */}
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: 'black' }}>
        <span style={{ background: 'black', color: 'white', width: '38px', height: '38px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>E</span>
        <span style={{ fontWeight: 'bold', fontSize: '20px' }}>Eman Shahzadi</span>
      </Link>

      {/* Links + Login Button */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#333' }}>Home</Link>
        <Link to="/about" style={{ textDecoration: 'none', color: '#333' }}>About</Link>
        <Link to="/services" style={{ textDecoration: 'none', color: '#333' }}>Services</Link>
        <Link to="/resume" style={{ textDecoration: 'none', color: '#333' }}>Resume</Link>
        <Link to="/contact" style={{ textDecoration: 'none', color: '#333' }}>Contact</Link>

        <Link to="/login" style={{ background: 'black', color: 'white', padding: '8px 20px', borderRadius: '20px', textDecoration: 'none', fontWeight: 'bold' }}>Login →</Link>
      </div>

    </nav>
  )
}
export default Navbar