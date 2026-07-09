import { useEffect, useState } from 'react'
import { useCountUp } from '../hooks/useCountUp'
import { useInView } from '../hooks/useInView'

function daysTogether(startDate) {
  const start = new Date(startDate)
  const today = new Date()
  start.setHours(0, 0, 0, 0)
  today.setHours(0, 0, 0, 0)
  return Math.floor((today - start) / (1000 * 60 * 60 * 24))
}

function Stat({ value, label, active, format }) {
  const count = useCountUp(value, active)
  const display = format ? format(count) : count

  return (
    <div className="stat">
      <span className="stat__value">{display}</span>
      <span className="stat__label">{label}</span>
    </div>
  )
}

export default function StatsBar({ edad, aniosNovios, fechaInicio }) {
  const [ref, visible] = useInView(0.3)
  const [dias, setDias] = useState(() => daysTogether(fechaInicio))

  useEffect(() => {
    setDias(daysTogether(fechaInicio))
  }, [fechaInicio])

  return (
    <div ref={ref} className="stats-bar">
      <Stat value={edad} label="años" active={visible} />
      <div className="stat__divider" />
      <Stat value={aniosNovios} label="años juntos" active={visible} />
      <div className="stat__divider" />
      <Stat value={dias} label="días contigo" active={visible} format={(n) => n.toLocaleString('es')} />
    </div>
  )
}
