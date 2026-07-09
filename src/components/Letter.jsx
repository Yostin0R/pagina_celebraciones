import { useState } from 'react'
import Reveal from './Reveal'

export default function Letter({ texto }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="block letter">
      {!open ? (
        <button
          type="button"
          className="envelope"
          onClick={() => setOpen(true)}
          aria-label="Abrir sobre"
        >
          <span className="envelope__flap" />
          <span className="envelope__body" />
          <span className="envelope__label">Abrir carta</span>
        </button>
      ) : (
        <div className="letter__content letter__content--open">
          {texto.split('\n\n').map((parrafo, i) => (
            <p key={i} style={{ animationDelay: `${i * 0.08}s` }}>
              {parrafo}
            </p>
          ))}
          <div className="letter__actions">
            <button type="button" className="btn-ghost" onClick={() => setOpen(false)}>
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
