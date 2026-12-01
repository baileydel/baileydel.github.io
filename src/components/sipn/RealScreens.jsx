import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import Reveal from '../Reveal'
import AppStoreBadge from './AppStoreBadge'

function RealScreens() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const up = useTransform(scrollYProgress, [0, 1], [60, -60])
  const down = useTransform(scrollYProgress, [0, 1], [-30, 50])

  return (
    <section className="section real" ref={ref}>
      <div className="wrap split">
        <div className="stack">
          <Reveal as="h2" className="display h2">
            And here&rsquo;s the app itself.
          </Reveal>
          <Reveal as="p" className="lede">
            Those screens were drawn for this page. These two are screenshots of Sipn running on an
            iPhone: the home screen, and search results sorted by what&rsquo;s trending today.
          </Reveal>
          <Reveal>
            <AppStoreBadge />
          </Reveal>
        </div>

        <div className="real-shots">
          <motion.img
            style={{ y: up }}
            src="/sipn/home.webp"
            width="646"
            height="1278"
            loading="lazy"
            alt="Sipn home screen: a search bar, top rated and recommended coffee shops with seat availability bars, and a feed of friends' reviews."
          />
          <motion.img
            style={{ y: down }}
            src="/sipn/search.webp"
            width="450"
            height="884"
            loading="lazy"
            alt="Sipn search screen: filter chips for close late, trending, open now and seating above a list of coffee shops."
          />
        </div>
      </div>
    </section>
  )
}

export default RealScreens
