function Hero() {
  return (
    <div className="hero" id="home">
      <div className="hero-text">
        <h1>Eman Shahzadi</h1><br/>
        <p>I'm a Frontend Developer & BSCS Student from Lahore</p>
        <a href="#about"><button className="btn">ABOUT ME</button></a>
      </div>
      <img src="https://unsplash.com/photos/mtlWsEdtMV4/download?w=400" alt="Eman Shahzadi" style={{ width: '350px', height: '350px', objectFit: 'cover', borderRadius: '50%' }} />
    </div>
  )
}
export default Hero