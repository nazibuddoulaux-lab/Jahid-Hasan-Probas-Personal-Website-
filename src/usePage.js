import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { projects, ubix } from './data.js'

const TITLE = document.title
const all = [...projects, ubix]
const read = () => all.find((p) => location.hash === `#case/${p.id}`) ?? null

// Which page is showing: a project (address ends in "#case/ipdc") or null for the home page.
// The home page stays in place, hidden, so Back returns to the same spot with the rows as they were.
export default function usePage() {
  const [project, setProject] = useState(read)
  const shown = useRef(project)
  const homeScroll = useRef(0)
  const byLink = useRef(false) // a link was clicked, as opposed to the browser's Back and Forward

  useEffect(() => {
    const click = (e) => {
      byLink.current = Boolean(e.target.closest?.('a[href^="#"]'))
      if (byLink.current && !shown.current) homeScroll.current = window.scrollY
    }
    const change = () => setProject(read())
    document.addEventListener('click', click, true)
    window.addEventListener('hashchange', change)
    return () => {
      document.removeEventListener('click', click, true)
      window.removeEventListener('hashchange', change)
    }
  }, [])

  useLayoutEffect(() => {
    document.title = project ? `${project.title} | JH Probas` : TITLE
    if (shown.current === project) return
    shown.current = project
    if (project) {
      window.scrollTo({ top: 0, behavior: 'instant' })
    } else if (byLink.current) {
      const target = document.getElementById(location.hash.slice(1))
      if (target) target.scrollIntoView({ behavior: 'instant' })
      else window.scrollTo({ top: 0, behavior: 'instant' })
    } else {
      window.scrollTo({ top: homeScroll.current, behavior: 'instant' })
    }
    byLink.current = false
  }, [project])

  return project
}
