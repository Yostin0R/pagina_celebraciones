import { useEffect, useState } from 'react'

export default function QuoteRotator({ frases }) {
  const [index, setIndex] = useState(0)
  const [fade, setFade] = useState(true)

  useEffect(() => {
    if (frases.length <= 1) return

    const interval = setInterval(() => {
      setFade(false)
      setTimeout(() => {
        setIndex((i) => (i + 1) % frases.length)
        setFade(true)
      }, 400)
    }, 5000)

    return () => clearInterval(interval)
  }, [frases.length])

  return (
    <section className="quotes">
      <blockquote className={`quotes__text ${fade ? 'quotes__text--in' : ''}`}>
        "{frases[index]}"
      </blockquote>
      {frases.length > 1 && (
        <div className="quotes__dots">
          {frases.map((_, i) => (
            <span key={i} className={`quotes__dot ${i === index ? 'quotes__dot--active' : ''}`} />
          ))}
        </div>
      )}
    </section>
  )
}
