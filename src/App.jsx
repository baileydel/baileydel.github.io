import { MotionConfig } from 'motion/react'

import Navigation from './components/Navigation'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Navigation />
      <main id="main">
        <HomePage />
      </main>
      <Footer />
    </MotionConfig>
  )
}

export default App
