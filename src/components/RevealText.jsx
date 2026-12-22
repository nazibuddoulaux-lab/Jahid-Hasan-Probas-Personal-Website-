import { Fragment } from 'react'

// A heading whose lines rise into view (see useReveal.js). "\n" in the text forces a line break.
export default function RevealText({ as: Tag = 'h2', className = '', children }) {
  return (
    <Tag className={`reveal-text ${className}`}>
      {children.split('\n').map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {line.split(' ').map((word, j) => (
            <Fragment key={j}>
              <span className="reveal-text__word"><span>{word}</span></span>{' '}
            </Fragment>
          ))}
        </Fragment>
      ))}
    </Tag>
  )
}
