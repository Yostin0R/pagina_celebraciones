import { useState } from 'react'

export default function GiftBox({ mensaje, onOpen }) {
  const [open, setOpen] = useState(false)

  const handleOpen = () => {
    if (open) return
    setOpen(true)
    onOpen?.()
  }

  return (
    <div className="block gift">
      <h3 className="block__subtitle">Un regalo más</h3>
      {!open ? (
        <button type="button" className="gift__box" onClick={handleOpen} aria-label="Abrir regalo">
          <span className="gift__ribbon" />
          <span className="gift__emoji">🎁</span>
          <span className="gift__hint">Toca para abrir</span>
        </button>
      ) : (
        <div className="gift__message">
          <p>{mensaje}</p>
        </div>
      )}
    </div>
  )
}
