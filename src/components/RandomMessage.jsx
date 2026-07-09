import { useState } from 'react'

export default function RandomMessage({ mensajes }) {
  const [mensaje, setMensaje] = useState(null)
  const [key, setKey] = useState(0)

  const revelar = () => {
    let next = mensajes[Math.floor(Math.random() * mensajes.length)]
    if (mensajes.length > 1 && next === mensaje) {
      next = mensajes[(mensajes.indexOf(next) + 1) % mensajes.length]
    }
    setMensaje(next)
    setKey((k) => k + 1)
  }

  return (
    <div className="random-msg">
      <button type="button" className="btn-outline" onClick={revelar}>
        Recibir un mensajito
      </button>
      {mensaje && (
        <p key={key} className="random-msg__text">
          {mensaje}
        </p>
      )}
    </div>
  )
}
