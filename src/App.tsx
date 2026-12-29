import { Download } from './components/Download'
import { Features } from './components/Features'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Players } from './components/Players'
import { Privacy } from './components/Privacy'
import { Setup } from './components/Setup'
import { Why } from './components/Why'
import { needsKey, useRelease } from './useRelease'

export function App() {
  const release = useRelease()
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
        <Download release={release} />
        {needsKey(release) && <Setup />}
        <Privacy />
      </main>
      <Footer />
    </>
  )
}
