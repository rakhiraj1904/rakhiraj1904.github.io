import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Qualifications from './components/Qualifications'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import CustomCursor from './components/CustomCursor'

function App() {
  return (
    <div className="App bg-zinc-950 min-h-screen cursor-none">
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Qualifications />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}

export default App
