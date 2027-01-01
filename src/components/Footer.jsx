import Link from './Link.jsx'
import ScribblePortrait from './ScribblePortrait.jsx'
import { email, footerColumns } from '../data.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__columns">
          {footerColumns.map((col) => (
            <div className="reveal" key={col.title}>
              <h2 className="footer__title">{col.title}</h2>
              <ul>
                {col.items.map((item) => (
                  <li key={item.label}><Link href={item.href}>{item.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <ScribblePortrait className="footer__portrait" src="/assets/portrait.webp" alt="Portrait of Probas in a cap and sunglasses, smiling" />
        <img className="footer__line" src="/assets/footer-line.svg" alt="" />
        <a className="footer__title" href={`mailto:${email}`}>{email}</a>
        <div className="footer__links">
          <Link href="#about">About Me</Link>
          <Link href="#resume">Resume</Link>
        </div>
      </div>
    </footer>
  )
}
