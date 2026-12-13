import { useState } from "react"

function Navbar() {
  const [open, setOpen] = useState(false)
  const isMobile=window.innerWidth <=768;
  return (
    <nav>
      <div className="logo" style={{display:"flex", flexDirection:"row", alignItems:"center", gap:"10px"}}>
        <span className="logo-circle">E</span>
        <h2>Eman Shahzadi</h2>
      </div>
      <button className="menu-btn" onClick={() => setOpen(!open)} style={{display: isMobile ? "block" : "none"}}></button>
      <div style={{display:"flex", flexDirection:"row", flexWrap:"wrap", gap:"14px", alignItems:"center", justifyContent:"center"}}>
        <a href="#home" onClick={() => setOpen(false)}>Home</a>
        <a href="#about" onClick={() => setOpen(false)}>About</a>
        <a href="#services" onClick={() => setOpen(false)}>Services</a>
        <a href="#resume" onClick={() => setOpen(false)}>Resume</a>
        <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
        <button className="login-btn" onClick={() => setOpen(false)} style={{marginLeft:"18px", background:"#000", color:"#fff", padding:"8px 20px", borderRadius:"20px", border:"none", cursor:"pointer", fontWeight:"600"}}>Login</button>
      </div>
    </nav>
  )
}
export default Navbar