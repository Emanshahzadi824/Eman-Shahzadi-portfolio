function Skills() {
  return (
    <div className="section">
      <h2>Skills</h2>
      <p>Frontend Developer Skills.</p>
      <div className="skills">
        <div>
          <b>HTML - 95%</b><div className="bar"><span style={{width:'95%'}}></span></div>
          <b>CSS - 90%</b><div className="bar"><span style={{width:'90%'}}></span></div>
          <b>JAVASCRIPT - 80%</b><div className="bar"><span style={{width:'80%'}}></span></div>
        </div>
        <div>
          <b>REACT - 75%</b><div className="bar"><span style={{width:'75%'}}></span></div>
          <b>TAILWIND CSS - 70%</b><div className="bar"><span style={{width:'70%'}}></span></div>
        </div>
      </div>

      <h2 style={{marginTop:'50px'}}>Facts</h2>
      <div className="facts">
        <div><h3>10+</h3><p>Clients</p></div>
        <div><h3>15+</h3><p>Projects</p></div>
        <div><h3>100+</h3><p>Hours Of Support</p></div>
        <div><h3>5</h3><p>Awards</p></div>
      </div>
    </div>
  )
}
export default Skills