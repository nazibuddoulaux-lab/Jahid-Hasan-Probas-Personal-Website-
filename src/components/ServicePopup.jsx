import { useEffect, useRef } from 'react'

// What a service includes. Closes with the X, the Esc key or a click outside.
export default function ServicePopup({ service, onClose }) {
  const ref = useRef(null)
  const { name, about, includes } = service

  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])

  const close = async () => {
    const dialog = ref.current
    dialog.classList.add('is-closing')
    await Promise.allSettled(dialog.getAnimations({ subtree: true }).map((a) => a.finished))
    dialog.close() // also puts the keyboard focus back on the card
  }

  return (
    <dialog
      className="popup"
      ref={ref}
      aria-labelledby="popup-title"
      onCancel={(e) => { e.preventDefault(); close() }}
      onClose={(e) => { if (!e.currentTarget.open) onClose() }} // still open: React's development check closed and reopened it
      onClick={(e) => { if (e.target === e.currentTarget) close() }}
    >
      <div className="popup__body">
        <div className="popup__head">
          <h2 id="popup-title">{name}</h2>
          <button type="button" aria-label="Close" onClick={close}>
            <img src="/assets/icon-close.svg" alt="" width="24" height="24" />
          </button>
        </div>
        <p className="popup__about">{about}</p>
        <ul className="popup__list">
          {includes.map(([label, detail]) => (
            <li key={label}>
              <h3>{label}</h3>
              <p>{detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  )
}
