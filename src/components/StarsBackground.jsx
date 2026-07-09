const STARS = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  size: `${1 + Math.random() * 2}px`,
  delay: `${Math.random() * 5}s`,
  duration: `${2 + Math.random() * 4}s`,
}))

export default function StarsBackground() {
  return (
    <div className="stars" aria-hidden="true">
      {STARS.map((s) => (
        <span
          key={s.id}
          className="stars__dot"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            animationDelay: s.delay,
            animationDuration: s.duration,
          }}
        />
      ))}
    </div>
  )
}
