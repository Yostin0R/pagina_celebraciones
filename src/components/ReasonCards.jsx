import { useState } from 'react'

export default function ReasonCards({ razones }) {
  const [flipped, setFlipped] = useState({})

  const toggle = (i) => {
    setFlipped((prev) => ({ ...prev, [i]: !prev[i] }))
  }

  return (
    <div className="block reasons">
      <h3 className="block__subtitle">Por qué te elijo</h3>
      <p className="block__hint">Toca cada tarjeta</p>
      <div className="reasons__grid">
        {razones.map((razon, i) => (
          <button
            key={i}
            type="button"
            className={`reason-card ${flipped[i] ? 'reason-card--flipped' : ''}`}
            onClick={() => toggle(i)}
          >
            <span className="reason-card__front">?</span>
            <span className="reason-card__back">{razon}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
