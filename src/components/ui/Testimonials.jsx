function Testimonials() {
  return (
    <div className="section" id="testimonials">
      <h2>Testimonials</h2>
      <p>What people say about my work.</p>
      <div className="cards">
        <div className="card">
          <p>"She is a very talented Frontend Developer. She made my portfolio very clean and beautiful. Highly recommended!"</p>
          <h3 style={{marginTop:'15px'}}>Ayesha Khan</h3>
          <p style={{color:'black'}}>Client - Lahore</p>
        </div>
        <div className="card">
          <p>"Her work is so neat and cute. She understands what client wants and delivers on time. Best for portfolio websites."</p>
          <h3 style={{marginTop:'15px'}}>Azlfa</h3>
          <p style={{color:'black'}}>Shop Owner</p>
        </div>
        <div className="card">
          <p>"As a BSCS student, his coding skills are really impressive. His React projects are clean and responsive."</p>
          <h3 style={{marginTop:'15px'}}>Ajmal Hussain</h3>
          <p style={{color:'black'}}>Class Fellow - BSCS</p>
        </div>
      </div>
    </div>
  )
}
export default Testimonials