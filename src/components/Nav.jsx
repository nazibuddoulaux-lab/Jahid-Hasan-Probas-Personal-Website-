import Link from './Link.jsx'
import { links, navLinks } from '../data.js'

export default function Nav({ current }) {
  return (
    <header className="nav">
      <a className="nav__logo" href="#top">JH PROBAS</a>
      <nav className="nav__links" aria-label="Main">
        {navLinks.map((l) => (
          <Link key={l.label} href={l.href} aria-current={current && current === l.href ? 'page' : undefined}>{l.label}</Link>
        ))}
      </nav>
      <Link className="btn" href={links.bookACall}>Book a Call</Link>
    </header>
  )
}
