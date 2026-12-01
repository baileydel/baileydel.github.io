import Navigation from './components/Navigation'
import HomePage from './pages/HomePage'

function App() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Navigation />
      <main id="main">
        <HomePage />
      </main>
    </>
  )
}

export default App
