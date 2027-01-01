import { useState } from 'react'
import ServicePopup from './ServicePopup.jsx'
import { services } from '../about.js'

// The "How I can help" cards. Clicking one opens its popup.
export default function Services() {
  const [open, setOpen] = useState(null)
  return (
    <>
      <ul className="services">
        {services.map((service) => (
          <li className="service reveal reveal--block" key={service.name}>
            <img src={`/assets/about/${service.image}.webp`} alt="" loading="lazy" style={{ '--crop': service.crop }} />
            <h3>
              <button type="button" aria-haspopup="dialog" onClick={() => setOpen(service)}>{service.name}</button>
            </h3>
            <p>{service.text}</p>
          </li>
        ))}
      </ul>
      {open && <ServicePopup service={open} onClose={() => setOpen(null)} />}
    </>
  )
}
