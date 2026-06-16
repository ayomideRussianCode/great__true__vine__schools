import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Academics from './components/Academics.jsx'
import News from './components/News.jsx'
import Gallery from './components/Gallery.jsx'
import Testimonials from './components/Testimonials.jsx'
import AdmissionsCTA from './components/AdmissionsCTA.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="font-sans text-[#1a1a2e]">
      <Navbar />
      <Hero />
      <About />
      <Academics />
      <News />
      <Gallery />
      <Testimonials />
      <AdmissionsCTA />
      <Contact />
      <Footer />
    </div>
  )
}
