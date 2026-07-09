export default function VideoSection({ archivo, titulo, descripcion }) {
  const listo = Boolean(archivo)

  return (
    <div className="block video-block">
      <h3 className="block__subtitle">{titulo}</h3>
      {descripcion && <p className="block__hint">{descripcion}</p>}

      {listo ? (
        <div className="video-block__player">
          <video
            src={archivo}
            controls
            playsInline
            preload="metadata"
            className="video-block__video"
          >
            Tu navegador no puede reproducir este video.
          </video>
        </div>
      ) : (
        <div className="video-block__placeholder">
          <span className="video-block__icon">▶</span>
          <p>El video aparecerá aquí</p>
          <small>
            Guarda tu video en <code>public/videos/</code> y pon la ruta en{' '}
            <code>config.js</code>
          </small>
        </div>
      )}
    </div>
  )
}
