function Footer() {
  return (
    <footer style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 30px', background: '#fff', borderTop: '1px solid #eee', flexWrap: 'wrap', gap: '10px' }}>
      
      {/* Left Side - Logo + Name */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span style={{ background: '#000000', color: 'white', width: '35px', height: '35px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>E</span>
        <span style={{ fontWeight: 'bold', fontSize: '18px' }}>Eman Shahzadi</span>
        <span style={{ color: '#888', fontSize: '14px' }}>© 2026 Eman Shahzadi — @emanshahzadi</span>
      </div>

      {/* Right Side - Social Icons */}
      <div style={{ display: 'flex', gap: '18px', fontSize: '20px' }}>
        <a href="https://facebook.com/emanshahzadi" target="_blank" style={{ color: '#333', textDecoration: 'none', fontWeight: 'bold' }}>f</a>
        <a href="https://twitter.com/emanshahzadi" target="_blank" style={{ color: '#333', textDecoration: 'none', fontWeight: 'bold' }}>𝕏</a>
        <a href="https://instagram.com/emanshahzadi" target="_blank" style={{ color: '#333', textDecoration: 'none' }}>📸</a>
        <a href="https://linkedin.com/in/emanshahzadi" target="_blank" style={{ color: '#333', textDecoration: 'none', fontWeight: 'bold' }}>in</a>
      </div>

    </footer>
  )
}
export default Footer