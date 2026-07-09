import { useState } from 'react'

function formatFecha(fecha) {
  if (!fecha) return ''
  const d = new Date(fecha + 'T12:00:00')
  return d.toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default function Timeline({ items, fechaInicio }) {
  const [active, setActive] = useState(0)
  const current = items[active]
  const progress = items.length > 1 ? (active / (items.length - 1)) * 100 : 100

  const goPrev = () => setActive((i) => Math.max(0, i - 1))
  const goNext = () => setActive((i) => Math.min(items.length - 1, i + 1))

  return (
    <div className="block story">
      <p className="block__hint">Desde el {formatFecha(fechaInicio)} hasta hoy</p>

      <div className="story__track">
        <div className="story__line">
          <div className="story__line-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="story__nodes">
          {items.map((item, i) => (
            <button
              key={i}
              type="button"
              className={`story__node ${i === active ? 'story__node--active' : ''} ${i < active ? 'story__node--past' : ''}`}
              onClick={() => setActive(i)}
              aria-current={i === active ? 'step' : undefined}
            >
              <span className="story__dot" />
              <span className="story__node-label">{item.etiqueta}</span>
            </button>
          ))}
        </div>
      </div>

      <article className="story__panel" key={active}>
        <header className="story__panel-header">
          <span className="story__chapter">
            Capítulo {active + 1} de {items.length}
          </span>
          {current.fecha && (
            <time className="story__date" dateTime={current.fecha}>
              {formatFecha(current.fecha)}
            </time>
          )}
        </header>
        <h3 className="story__panel-title">{current.titulo}</h3>
        <p className="story__panel-text">{current.texto}</p>
        {current.detalle && (
          <blockquote className="story__quote">{current.detalle}</blockquote>
        )}
      </article>

      <div className="story__nav">
        <button type="button" className="btn-ghost" onClick={goPrev} disabled={active === 0}>
          ← Anterior
        </button>
        <span className="story__counter">
          {active + 1} / {items.length}
        </span>
        <button
          type="button"
          className="btn-ghost"
          onClick={goNext}
          disabled={active === items.length - 1}
        >
          Siguiente →
        </button>
      </div>
    </div>
  )
}
