function Contact() {
  return (
    <div className="section" id="contact">
      <h2>Contact</h2>
      <p>Let's work together! If you want a portfolio or a website, feel free to contact me.</p>
      <div className="contact-box">
        <div>
          <p><b>Location:</b><br/>Lahore, Pakistan</p><br/>
          <p><b>Email:</b><br/>muhammadnajamvirk@gmail.com</p><br/>
          <p><b>Call:</b><br/>+92 321 9316145</p><br/>
          <p><b>Education:</b><br/>ICS + BSCS (Continue)</p><br/>
          <p><b>Field:</b><br/>Frontend Developer</p>
        </div>
        <div style={{flex:1}}>
          <input placeholder="Eman Shahzadi" />
          <input placeholder="muhammadnajamvirk@gmail.com" />
          <input placeholder="Subject" />
          <textarea rows="4" placeholder="Message"></textarea>
          <button className="btn">Send Message</button>
        </div>
      </div>
    </div>
  )
}
export default Contact