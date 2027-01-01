import { Fragment } from 'react'

// A heading whose lines rise into view (see useReveal.js). "\n" in the text forces a line break. mutedLines: how many lines at the start are dimmed.
export default function RevealText({ as: Tag = 'h2', className = '', mutedLines = 0, children }) {
  return (
    <Tag className={`reveal-text ${className}`}>
      {children.split('\n').map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {line.split(' ').map((word, j) => (
            <Fragment key={j}>
              <span className={`reveal-text__word${i < mutedLines ? ' reveal-text__word--muted' : ''}`}><span>{word}</span></span>{' '}
            </Fragment>
          ))}
        </Fragment>
      ))}
    </Tag>
  )
}
