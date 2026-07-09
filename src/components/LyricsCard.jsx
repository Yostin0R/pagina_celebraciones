export default function LyricsCard({ titulo, artista, versos }) {
  return (
    <div className="block lyrics">
      <h3 className="block__subtitle">
        {titulo} — {artista}
      </h3>
      <div className="lyrics__card">
        {versos.map((linea, i) => (
          <p key={i} className="lyrics__line" style={{ animationDelay: `${i * 0.15}s` }}>
            {linea}
          </p>
        ))}
      </div>
    </div>
  )
}
