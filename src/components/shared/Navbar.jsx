import { NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';

function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      {/* CSS isi file me - alag file nahi */}
      <style>{`
        .navbar {
          display: flex; justify-content: space-between; align-items: center;
          padding: 14px 35px; background: white;
          position: sticky; top: 0; z-index: 100;
        }
        .logo-area { display: flex; align-items: center; gap: 10px; cursor: pointer; }
        .e-logo {
          width: 36px; height: 36px; background: black; color: white;
          border-radius: 50%; display: flex; align-items: center; justify-content: center;
          font-weight: 800; font-size: 18px;
        }
        .logo-text { font-size: 20px; font-weight: 600; color: black; }
        .nav-links { display: flex; gap: 30px; }
        .nav-links a { text-decoration: none; color: #333; font-size: 15px; }
        .nav-links a.active { font-weight: 700; border-bottom: 2px solid black; padding-bottom: 3px; }
        .login-btn {
          background: black; color: white; border: none;
          padding: 8px 22px; border-radius: 20px; cursor: pointer; font-weight: 600;
        }
        .hamburger { display: none; font-size: 24px; cursor: pointer; }
        @media (max-width: 768px) {
  .navbar { 
    flex-direction: column; 
    padding: 12px 10px; 
    gap: 10px;
  }
  .nav-links {
    display: flex !important;
    gap: 12px;
    flex-wrap: wrap;
    justify-content: center;
  }
  .nav-links a { font-size: 13px; }
  .login-btn { padding: 6px 16px; font-size: 13px; }
  .hamburger { display: none; }
  .desktop-btn { display: block; }
  .logo-text { font-size: 17px; }
}
        }
      `}</style>

      <nav className="navbar">
        {/* LEFT - E Logo */}
        <div className="logo-area" onClick={() => navigate("/")}>
          <div className="e-logo">E</div>
          <span className="logo-text">Eman Shahzadi</span>
        </div>

        {/* CENTER - Links */}
        <div className={open ? "nav-links active" : "nav-links"}>
          <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/about" onClick={() => setOpen(false)}>About</NavLink>
          <NavLink to="/services" onClick={() => setOpen(false)}>Services</NavLink>
          <NavLink to="/resume" onClick={() => setOpen(false)}>Resume</NavLink>
          <NavLink to="/contact" onClick={() => setOpen(false)}>Contact</NavLink>
        </div>

        {/* RIGHT - Login Button */}
        <button className="login-btn desktop-btn" onClick={() => navigate("/login")}>
          Login
        </button>

        <div className="hamburger" onClick={() => setOpen(!open)}>
          {open ? "✖️" : "☰"}
        </div>
      </nav>
    </>
  );
}

export default Navbar;