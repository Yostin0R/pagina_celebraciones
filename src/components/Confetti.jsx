import { useEffect, useState } from 'react'

const COLORS = ['#b8a9d9', '#8b6fc0', '#d4c5f0', '#a78bfa', '#c4b5fd']

export default function Confetti({ burst }) {
  const [pieces, setPieces] = useState([])

  useEffect(() => {
    if (!burst) return

    const generated = Array.from({ length: 24 }, (_, i) => ({
      id: `${burst}-${i}`,
      left: `${20 + Math.random() * 60}%`,
      delay: `${Math.random() * 0.4}s`,
      color: COLORS[i % COLORS.length],
      rotate: `${Math.random() * 360}deg`,
    }))

    setPieces(generated)
    const timer = setTimeout(() => setPieces([]), 3000)
    return () => clearTimeout(timer)
  }, [burst])

  if (!pieces.length) return null

  return (
    <div className="confetti-burst" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="confetti-burst__piece"
          style={{
            left: p.left,
            animationDelay: p.delay,
            backgroundColor: p.color,
            transform: `rotate(${p.rotate})`,
          }}
        />
      ))}
    </div>
  )
}
