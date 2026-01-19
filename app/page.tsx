import Header from './components/Header'
import Hero from './components/Hero'
import Studio from './components/Studio'
import Projects from './components/Projects'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Studio />
      <Projects />
      <FAQ />
      <Footer />
    </main>
  )
}