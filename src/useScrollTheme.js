import { useEffect } from 'react'

// The page is light at the very top and dark once scrolling starts; it turns light again back at the top.
// Colours and fade speed are in styles.css (:root). START is how far, in px, counts as "started scrolling".
const START = 4

export default function useScrollTheme() {
  useEffect(() => {
    const root = document.documentElement
    const meta = document.querySelector('meta[name="theme-color"]')
    const update = () => {
      const theme = window.scrollY > START ? 'dark' : 'light'
      if (root.dataset.theme === theme) return
      root.dataset.theme = theme
      meta?.setAttribute('content', theme === 'dark' ? '#000000' : '#f5f5f2')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
}
