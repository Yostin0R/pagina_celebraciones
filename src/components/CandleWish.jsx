import { useState } from 'react'

export default function CandleWish({ onBlow }) {
  const [lit, setLit] = useState(true)
  const [wish, setWish] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleBlow = () => {
    if (!lit) return
    setLit(false)
    onBlow?.()
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="block candle">
      <h3 className="block__subtitle">Pide un deseo</h3>
      <p className="block__hint">
        {lit ? 'Sopla la vela' : '¡Que se cumpla!'}
      </p>
      <div className="candle__scene">
        <button
          type="button"
          className={`candle__flame ${lit ? 'candle__flame--on' : ''}`}
          onClick={handleBlow}
          disabled={!lit}
          aria-label="Soplar vela"
        >
          {lit ? '🕯️' : '✨'}
        </button>
        {!lit && !submitted && (
          <form className="candle__form" onSubmit={handleSubmit}>
            <input
              type="text"
              value={wish}
              onChange={(e) => setWish(e.target.value)}
              placeholder="Tu deseo..."
              maxLength={120}
            />
            <button type="submit" className="btn-outline btn--sm" disabled={!wish.trim()}>
              Guardar
            </button>
          </form>
        )}
        {submitted && <p className="candle__saved">Deseo guardado, solo para ti.</p>}
      </div>
    </div>
  )
}
