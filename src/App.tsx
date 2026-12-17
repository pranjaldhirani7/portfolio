import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Journey } from './components/Journey'
import { Education } from './components/Education'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Achievements } from './components/Achievements'
import { BeyondCoding } from './components/BeyondCoding'
import { Goals } from './components/Goals'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Journey />
        <Education />
        <Skills />
        <Projects />
        <Achievements />
        <BeyondCoding />
        <Goals />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
