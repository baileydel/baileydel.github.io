import { ArrowDown, GithubIcon } from './Icons'
import './Hero.css'

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap split">
        <div className="stack">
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

        <div className="hero-visual">
          <img
            src="/sipn/shop.webp"
            width="802"
            height="1242"
            alt="Sipn on an iPhone: the page for a coffee shop, with a card reading Seat Availability: High, updated 10 minutes ago."
          />
        </div>
      </div>
    </section>
  )
}

export default Hero
