import RevealText from './RevealText.jsx'
import { processSteps } from '../data.js'

// The steps run down a staircase, one column to the right each time. Past the middle, the text moves to the left of its step.
export default function Process() {
  return (
    <section className="process container" id="process">
      <RevealText className="display process__heading">My Work Process</RevealText>
      <div className="process__board">
        <div className="process__guides" aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => <span key={i} />)}
        </div>
        <ol>
          {processSteps.map(({ name, text, highlight }, i) => (
            <li
              className={`process__step reveal${i > 3 ? ' process__step--flip' : ''}${highlight ? ' process__step--highlight' : ''}`}
              key={name}
              style={{ '--column': i > 3 ? 6 - i : i, '--after': `${80 + i * 90}ms` }}
            >
              <h3><span>{String(i + 1).padStart(2, '0')}</span>{name}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
