import Hero from './components/Hero.jsx'
import Countdown from './components/Countdown.jsx'
import Familia from './components/Familia.jsx'
import Details from './components/Details.jsx'
import Gallery from './components/Gallery.jsx'
import Location from './components/Location.jsx'
import Rsvp from './components/Rsvp.jsx'
import Footer from './components/Footer.jsx'
import MusicToggle from './components/MusicToggle.jsx'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <main id="contenido">
        <Hero />
        <Countdown />
        <Familia />
        <Details />
        <Gallery />
        <Location />
        <Rsvp />
      </main>
      <Footer />
      <MusicToggle />
    </>
  )
}
