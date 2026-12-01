import { motion } from 'motion/react'
import { ArrowDown, GithubIcon } from './Icons'
import './Hero.css'

const headline = ['I', 'build', 'sipn,', 'a', 'community', 'app', 'for', 'coffee', 'shops.']
const ease = [0.2, 0.7, 0.2, 1]

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap split">
        <div className="stack">
          <h1 className="display hero-title" aria-label={headline.join(' ')}>
            {headline.map((word, i) => (
              <span className="word" key={i} aria-hidden="true">
                <motion.span
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.1 + i * 0.045, ease }}
                >
                  {word === 'sipn,' ? (
                    <>
                      <span className="hero-logo">sipn</span>,
                    </>
                  ) : (
                    word
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="lede"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease }}
          >
            People use it to find coffee shops, review them, share lists with friends and tell each
            other how busy a place is. I work on all of it: the iOS app, the API behind it and the
            tools that run it. Scroll to see how it works, then the rest of what I&rsquo;ve built.
          </motion.p>

          <motion.div
            className="actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85, ease }}
          >
            <a className="button" href="#sipn">
              See how Sipn works <ArrowDown />
            </a>
            <a className="button ghost" href="https://github.com/baileydel">
              <GithubIcon /> github.com/baileydel
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, y: 60, rotate: 4 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease }}
        >
          <img
            src="/sipn/shop.webp"
            width="802"
            height="1242"
            alt="Sipn on an iPhone: the page for a coffee shop, with a card reading Seat Availability: High, updated 10 minutes ago."
          />
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
