import { useEffect, useState } from 'react'
import './Navigation.css'

const links = [
  { href: '#sipn', label: 'Sipn' },
  { href: '#engineering', label: 'Engineering' },
  { href: '#github', label: 'GitHub' },
  { href: '#coursework', label: 'Coursework' },
]

function Navigation() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={scrolled ? 'nav is-scrolled' : 'nav'}>
      <div className="wrap nav-bar">
        <a className="nav-brand" href="#top">
          Bailey Delker
        </a>
        <nav>
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Navigation
