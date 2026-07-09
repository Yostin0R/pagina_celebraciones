import { useEffect, useState } from 'react'

const SECTIONS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'carta', label: 'Carta' },
  { id: 'video', label: 'Video' },
  { id: 'historia', label: 'Historia' },
  { id: 'sentimientos', label: 'Sentimientos' },
  { id: 'recuerdos', label: 'Recuerdos' },
  { id: 'celebrar', label: 'Celebrar' },
  { id: 'planes', label: 'Futuro' },
]

export default function NavBar() {
  const [active, setActive] = useState('inicio')

  useEffect(() => {
    const onScroll = () => {
      const offset = 120
      let current = SECTIONS[0].id

      for (const s of SECTIONS) {
        const el = document.getElementById(s.id)
        if (el && el.getBoundingClientRect().top <= offset) current = s.id
      }

      setActive(current)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="nav-bar" aria-label="Secciones">
      {SECTIONS.map((s) => (
        <button
          key={s.id}
          type="button"
          className={active === s.id ? 'nav-bar__active' : ''}
          onClick={() => scrollTo(s.id)}
        >
          {s.label}
        </button>
      ))}
    </nav>
  )
}
