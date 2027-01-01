import Link from './Link.jsx'
import { links } from '../data.js'

// "Book a Call" and "Download Resume", under the main heading of a page.
export default function Actions() {
  return (
    <div className="hero__actions reveal">
      <Link className="btn" href={links.bookACall}>Book a Call</Link>
      <Link className="hero__resume" href={links.resume} download>
        <img src="/assets/icon-download.svg" alt="" width="24" height="24" />
        Download Resume
      </Link>
    </div>
  )
}
