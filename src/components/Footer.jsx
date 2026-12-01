import { ArrowUpRight } from './Icons'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="display footer-line">
          Thanks for scrolling. The code I can share is on <a href="https://github.com/baileydel">GitHub</a>.
        </p>
        <ul className="footer-links">
          <li>
            <a href="https://github.com/baileydel">
              GitHub <ArrowUpRight size={14} />
            </a>
          </li>
          <li>
            <a href="https://sipnapp.com/">
              sipnapp.com <ArrowUpRight size={14} />
            </a>
          </li>
          <li>
            <a href="https://apps.apple.com/us/app/sipn/id6743685990">
              Sipn on the App Store <ArrowUpRight size={14} />
            </a>
          </li>
          <li>
            <a href="https://github.com/baileydel/baileydel.github.io">
              Source for this site <ArrowUpRight size={14} />
            </a>
          </li>
        </ul>
        <p className="footer-fine">Bailey Delker &copy; {new Date().getFullYear()}</p>
      </div>
    </footer>
  )
}

export default Footer
