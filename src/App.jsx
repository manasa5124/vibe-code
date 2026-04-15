import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-[#0f0a1e] bg-grid relative">
      {/* Ambient background blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-0 -left-40 w-[500px] h-[500px] bg-primary-600/20 rounded-full blur-[128px] animate-pulse-slow" />
        <div className="absolute top-1/3 -right-40 w-[400px] h-[400px] bg-accent-500/15 rounded-full blur-[128px] animate-pulse-slow" />
        <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[128px] animate-pulse-slow" />
      </div>

      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
