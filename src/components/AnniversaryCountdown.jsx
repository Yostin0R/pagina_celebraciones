import { useEffect, useState } from 'react'

function daysUntilAnniversary(month, day) {
  const now = new Date()
  let next = new Date(now.getFullYear(), month - 1, day)
  next.setHours(0, 0, 0, 0)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  if (next <= today) next = new Date(now.getFullYear() + 1, month - 1, day)
  return Math.ceil((next - today) / (1000 * 60 * 60 * 24))
}

export default function AnniversaryCountdown({ mes, dia }) {
  const [dias, setDias] = useState(() => daysUntilAnniversary(mes, dia))

  useEffect(() => {
    setDias(daysUntilAnniversary(mes, dia))
  }, [mes, dia])

  return (
    <div className="countdown">
      <span className="countdown__value">{dias}</span>
      <span className="countdown__label">días para nuestro aniversario</span>
    </div>
  )
}
