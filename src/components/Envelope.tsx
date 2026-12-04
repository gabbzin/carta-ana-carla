import { useState } from 'react'
import type { Letter } from '../content.ts'

type Props = { letter: Letter; hint: string }

export function Envelope({ letter, hint }: Props) {
  const [open, setOpen] = useState(false)
  const headId = `b-${letter.id}`
  const bodyId = `c-${letter.id}`

  return (
    <li className={open ? 'env open' : 'env'}>
      <span className="flap" aria-hidden="true">
        <i />
      </span>
      <button
        type="button"
        className="env-head"
        id={headId}
        aria-expanded={open}
        aria-controls={bodyId}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="badge" aria-hidden="true">
          {letter.emoji}
        </span>
        <span className="env-title">{letter.title}</span>
        <span className="env-hint">{hint}</span>
      </button>
      <div className="env-body" id={bodyId} role="region" aria-labelledby={headId} inert={!open}>
        <div className="env-inner">
          <div className="letter">
            {letter.blocks.map((block, i) =>
              block.type === 'p' ? (
                <p key={i}>{block.text}</p>
              ) : (
                <blockquote key={i} className="mini-verse" style={{ marginLeft: 0, marginRight: 0 }}>
                  {block.text}
                  <cite>{block.ref}</cite>
                </blockquote>
              ),
            )}
          </div>
        </div>
      </div>
    </li>
  )
}
