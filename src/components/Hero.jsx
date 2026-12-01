import { ArrowDown, GithubIcon } from './Icons'
import './Hero.css'

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap stack">
        <h1 className="display hero-title">I build Sipn, a community app for coffee shops.</h1>
        <p className="lede">
          People use it to find coffee shops, review them, share lists with friends and tell each
          other how busy a place is. I work on all of it: the iOS app, the API behind it and the
          tools that run it. Scroll to see how it works, then the rest of what I&rsquo;ve built.
        </p>
        <div className="actions">
          <a className="button" href="#sipn">
            See how Sipn works <ArrowDown />
          </a>
          <a className="button ghost" href="https://github.com/baileydel">
            <GithubIcon /> github.com/baileydel
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
