import { useInView } from '../hooks/useInView'

export default function Promises({ items }) {
  const [ref, visible] = useInView()

  return (
    <div ref={ref} className="block promises">
      <h3 className="block__subtitle">Mis promesas</h3>
      <ul className={`promises__list ${visible ? 'promises__list--visible' : ''}`}>
        {items.map((item, i) => (
          <li key={i} style={{ transitionDelay: `${i * 120}ms` }}>
            <span className="promises__check">✓</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
