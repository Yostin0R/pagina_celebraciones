import { useInView } from '../hooks/useInView'

export default function FuturePlans({ planes }) {
  const [ref, visible] = useInView()

  return (
    <div ref={ref} className="plans">
      <ul className={`plans__list ${visible ? 'plans__list--visible' : ''}`}>
        {planes.map((plan, i) => (
          <li key={i} style={{ transitionDelay: `${i * 100}ms` }}>
            <span className="plans__num">{String(i + 1).padStart(2, '0')}</span>
            <span>{plan}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
