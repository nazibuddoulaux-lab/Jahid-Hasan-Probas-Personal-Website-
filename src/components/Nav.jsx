import { useEffect, useRef, useState } from 'react'
import { navLinks } from '../data.js'

// Floating pill nav (Figma node 1389:5357)
export default function Nav() {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const close = (e) => {
      if (e.type === 'keydown' ? e.key === 'Escape' : !ref.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', close)
    }
  }, [open])

  return (
    <nav className="nav" ref={ref} aria-label="Main">
      <div className="nav__pill">
        <a href="#top" className="nav__brand" aria-label="Home">
          <img src="/assets/wordmark.svg" alt="" width="105.024" height="18.312" />
        </a>
        <button
          className="nav__icon-btn"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <img src="/assets/icon-menu-circle.svg" alt="" width="24" height="24" />
        </button>
      </div>
      <a className="nav__round" href="#contact" aria-label="Book a call">
        <img src="/assets/icon-calendar.svg" alt="" width="24" height="24" />
      </a>

      {open && (
        <ul id="nav-menu" className="nav__menu">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}
