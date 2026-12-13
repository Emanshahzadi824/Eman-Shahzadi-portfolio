import Navbar from '../components/shared/Navbar'
import Hero from '../components/ui/Hero'
import Footer from '../components/shared/Footer'
import About from '../components/ui/About'
import Resume from '../components/ui/Resume'
import Testimonials from '../components/ui/Testimonials'

function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Resume />
      <Testimonials />
      <Footer />
    </div>
  )
}
export default Home