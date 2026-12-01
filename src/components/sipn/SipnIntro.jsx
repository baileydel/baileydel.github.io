import { ArrowUpRight } from '../Icons'
import CountUp from '../CountUp'
import Reveal from '../Reveal'
import { SIPN_SITE_URL, stats } from '../../data/sipn'
import AppStoreBadge from './AppStoreBadge'
import './sipn.css'

function SipnIntro() {
  return (
    <section className="sipn-intro" id="sipn">
      <div className="wrap">
        <Reveal className="sipn-brand">
          <img src="/sipn/logo.webp" width="500" height="500" alt="Sipn app icon" />
          <p>Featured project · iOS app · On the App Store</p>
        </Reveal>

        <Reveal as="h2" className="display sipn-title">
          Sipn is a community coffee shop app. <em>The people who go there keep it current.</em>
        </Reveal>

        <div className="split">
          <Reveal className="stack">
            <p className="lede">
              It&rsquo;s a live app. People add the shops they love, review them with photos, build
              ranked lists, follow their friends, and report how many seats are free right now.
            </p>
            <p className="lede">
              The iOS and backend repositories are private. So instead of linking to code, the next
              few screens are a working re-creation of the app, followed by how the system behind
              it is built.
            </p>
            <div className="actions">
              <AppStoreBadge />
              <a className="button ghost" href={SIPN_SITE_URL}>
                sipnapp.com <ArrowUpRight />
              </a>
            </div>
          </Reveal>

          <dl className="sipn-stats">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08}>
                <dt>{stat.label}</dt>
                <dd className="display">
                  <CountUp to={stat.value} suffix={stat.suffix} />
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

export default SipnIntro
