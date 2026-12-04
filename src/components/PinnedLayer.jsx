import { useEffect, useRef } from 'react'

// Layered scroll: the upper block (hero + logos) scrolls normally until its bottom edge reaches
// the bottom of the viewport, then stays put while the next block (the video) slides up over it.
// Sticky needs a `top` that leaves the whole block visible, so we measure it and set
// top = viewport height − block height (negative when the block is taller than the screen).
//
// While the video rises, the pinned block fades out and turns grayscale in step with it:
// --cover goes 0 → 1 as the video's top edge travels from the bottom of the screen to the top.
export default function PinnedLayer({ pinned, children }) {
  const pinRef = useRef(null)
  const overRef = useRef(null)

  // sticky offset
  useEffect(() => {
    const el = pinRef.current
    if (!el) return
    const update = () => {
      // getBoundingClientRect is in screen px; sticky `top` is in the page's zoomed px
      const zoom = el.currentCSSZoom || 1
      const top = Math.min(0, window.innerHeight - el.getBoundingClientRect().height) / zoom
      el.style.top = `${top}px`
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    window.addEventListener('resize', update)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [])

  // scroll-linked fade + grayscale
  useEffect(() => {
    const pin = pinRef.current
    const over = overRef.current
    if (!pin || !over) return
    let frame = 0
    let last = -1
    const update = () => {
      frame = 0
      const target = over.firstElementChild || over
      const vh = window.innerHeight
      const top = target.getBoundingClientRect().top
      const p = Math.min(1, Math.max(0, (vh - top) / vh))
      // skip tiny changes so we don't restyle the big layer for nothing
      if (Math.abs(p - last) < 0.002) return
      last = p
      pin.style.setProperty('--cover', p.toFixed(4))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div className="layered">
      <div className="layered__pin" ref={pinRef}>
        {pinned}
      </div>
      <div className="layered__over" ref={overRef}>
        {children}
      </div>
    </div>
  )
}
