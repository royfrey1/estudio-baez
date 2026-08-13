import About from './sections/About'
import AnnouncementBar from './sections/AnnouncementBar'
import Benefits from './sections/Benefits'
import ContactForm from './sections/ContactForm'
import CtaFinal from './sections/CtaFinal'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import Footer from './sections/Footer'
import Gallery from './sections/Gallery'
import Hero from './sections/Hero'
import Navbar from './sections/Navbar'
import PracticeAreas from './sections/PracticeAreas'
import Services from './sections/Services'
import Team from './sections/Team'
import Testimonials from './sections/Testimonials'

export default function App() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Team />
        <Services />
        <PracticeAreas />
        <Benefits />
        <Gallery />
        <Testimonials />
        <ContactForm />
        <CtaFinal />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}