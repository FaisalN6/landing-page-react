import './App.css'
import Navbar from './navbar/Navbar.jsx'
import Hero from './maincontent/Hero.jsx'
import About from './maincontent/About.jsx'
import Skills from './maincontent/Skills.jsx'
import Projects from './maincontent/Projects.jsx'
import Contact from './maincontent/Contact.jsx'
import Footer from './footer/Footer.jsx'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
