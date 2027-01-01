import type { CSSProperties } from 'react'

/** A page heading. Pass an array to control the line breaks; each line rises in turn. */
export function Headline({ lines, className = 'display' }: { lines: string | string[]; className?: string }) {
  const list = typeof lines === 'string' ? [lines] : lines
  return (
    <h1 className={className}>
      {list.map((line, index) => (
        <span key={line} className="rise" style={{ '--line': index } as CSSProperties}>
          {/* The space keeps words apart for screen readers and search engines. */}
          <span>{line} </span>
        </span>
      ))}
    </h1>
  )
}
