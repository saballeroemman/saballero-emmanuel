import { Navbar } from "./layout/Navbar.jsx"
import { Hero } from "./sections/Hero.jsx"
import { About } from "./sections/About.jsx"
import { Projects } from "./sections/Projects.jsx"
import { Experience } from "./sections/Experience.jsx"
import { Contacts } from "./sections/Contacts.jsx"
import { Footer } from "./layout/Footer.jsx"

function App() {

  return (
    
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Contacts />      
      </main>
      <Footer />
    </div>

  )
}

export default App
