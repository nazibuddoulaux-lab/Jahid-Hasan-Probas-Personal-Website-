import { useEffect } from 'react'

const LINE_DELAY = 110 // ms between one line of a heading and the next
const WORD_DELAY = 18 // ms between words on the same line

// Give each word its delay, line by line, using the way the text has actually wrapped on this screen.
function staggerLines(heading) {
  let line = -1
  let word = 0
  let top = null
  heading.querySelectorAll('.reveal-text__word').forEach((el) => {
    if (el.offsetTop !== top) {
      top = el.offsetTop
      line += 1
      word = 0
    }
    el.style.setProperty('--delay', `${line * LINE_DELAY + word * WORD_DELAY}ms`)
    word += 1
  })
}

// Plays the scroll animations once, when each piece of text, image or card scrolls into view.
export default function useReveal() {
  useEffect(() => {
    let stopped = false
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return
          staggerLines(target)
          target.classList.add('is-in')
          observer.unobserve(target)
        })
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    // Wait for the fonts, so lines are measured (and first seen) in the right typeface
    document.fonts.ready.then(() => {
      if (!stopped) document.querySelectorAll('.reveal-text, .reveal').forEach((el) => observer.observe(el))
    })
    return () => {
      stopped = true
      observer.disconnect()
    }
  }, [])
}
