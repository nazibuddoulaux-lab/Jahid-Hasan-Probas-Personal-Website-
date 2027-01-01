import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { projects, ubix, zentra } from './data.js'

const TITLE = document.title
const all = [...projects, ubix, zentra]
export const WORK = { title: 'Work', hash: '#work' }
export const ABOUT = { title: 'About Me', hash: '#about' }
export const RESUME = { title: 'Resume', hash: '#resume' }
const read = () =>
  [WORK, ABOUT, RESUME].find((p) => location.hash === p.hash) ?? all.find((p) => location.hash === `#case/${p.id}`) ?? null

// Which page is showing: a project (address ends in "#case/ipdc"), WORK, ABOUT, RESUME or null for the home page.
// The home page stays in place, hidden, so Back returns to the same spot with the rows as they were.
// Back to the Work page returns to the same spot too.
export default function usePage() {
  const [page, setPage] = useState(read)
  const shown = useRef(page)
  const scrolls = useRef({ home: 0, work: 0 }) // where the home page and the Work page were left
  const byLink = useRef(false) // a link was clicked, as opposed to the browser's Back and Forward

  useEffect(() => {
    const click = (e) => {
      const link = e.target.closest?.('a[href^="#"]')
      byLink.current = Boolean(link) && link.hash !== location.hash
      if (!byLink.current) return
      if (!shown.current) scrolls.current.home = window.scrollY
      if (shown.current === WORK) scrolls.current.work = window.scrollY
    }
    const change = () => setPage(read())
    document.addEventListener('click', click, true)
    window.addEventListener('hashchange', change)
    return () => {
      document.removeEventListener('click', click, true)
      window.removeEventListener('hashchange', change)
    }
  }, [])

  useLayoutEffect(() => {
    document.title = page ? `${page.title} | JH Probas` : TITLE
    if (shown.current === page) return
    shown.current = page
    if (page) {
      window.scrollTo({ top: page === WORK && !byLink.current ? scrolls.current.work : 0, behavior: 'instant' })
    } else if (byLink.current) {
      const target = document.getElementById(location.hash.slice(1))
      if (target) target.scrollIntoView({ behavior: 'instant' })
      else window.scrollTo({ top: 0, behavior: 'instant' })
    } else {
      window.scrollTo({ top: scrolls.current.home, behavior: 'instant' })
    }
    byLink.current = false
  }, [page])

  return page
}
