import { useState } from 'react'

function ImageSlot({ src, caption, index, onOpen }) {
  return (
    <figure className="image-slot">
      <button
        type="button"
        className="image-slot__frame"
        onClick={() => src && onOpen({ src, caption })}
        disabled={!src}
      >
        {src ? (
          <img src={src} alt={caption || `Foto ${index + 1}`} loading="lazy" />
        ) : (
          <div className="image-slot__placeholder">
            <span>Foto {index + 1}</span>
            <small>public/images/</small>
          </div>
        )}
      </button>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

function Lightbox({ photo, onClose }) {
  if (!photo) return null

  return (
    <div className="lightbox" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="lightbox__inner" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="lightbox__close" onClick={onClose} aria-label="Cerrar">
          ×
        </button>
        <img src={photo.src} alt={photo.caption || ''} />
        {photo.caption && <p>{photo.caption}</p>}
      </div>
    </div>
  )
}

export default function ImageGallery({ fotos }) {
  const [lightbox, setLightbox] = useState(null)

  return (
    <div className="block gallery">
      <p className="block__hint">Toca una foto para verla en grande</p>
      <div className="gallery__grid">
        {fotos.map((foto, i) => (
          <ImageSlot
            key={i}
            src={foto.src}
            caption={foto.caption}
            index={i}
            onOpen={setLightbox}
          />
        ))}
      </div>
      <Lightbox photo={lightbox} onClose={() => setLightbox(null)} />
    </div>
  )
}
