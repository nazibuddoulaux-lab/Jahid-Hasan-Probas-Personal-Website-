import { tools } from '../data.js'

// The row of design tools under the hero.
export default function Tools() {
  return (
    <section className="tools container">
      <h2 className="tools__title reveal">My Creative Ecosystem ...</h2>
      <ul className="tools__list">
        {tools.map(({ name, image }, i) => (
          <li className="reveal" key={name} style={{ '--after': `${80 + i * 50}ms` }}>
            <img className={`tools__icon tools__icon--${image}`} src={`/assets/tools/${image}.webp`} alt={name} title={name} width="44" height="44" />
          </li>
        ))}
        <li className="tools__more reveal" style={{ '--after': `${80 + tools.length * 50}ms` }}>+ many more</li>
      </ul>
    </section>
  )
}
