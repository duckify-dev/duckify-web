import { Download } from './components/Download'
import { Features } from './components/Features'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Players } from './components/Players'
import { Privacy } from './components/Privacy'
import { Setup } from './components/Setup'
import { Why } from './components/Why'

export function App() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <div>
          <Why />
        </div>
        <Features />
        <Players />
        <Download />
        <Setup />
        <Privacy />
      </main>
      <Footer />
    </>
  )
}
