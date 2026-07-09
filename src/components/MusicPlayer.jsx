import { forwardRef, useEffect, useState } from 'react'

const MusicPlayer = forwardRef(function MusicPlayer(
  { archivo, titulo, artista, showBar = true },
  ref,
) {
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)

  useEffect(() => {
    const audio = ref?.current
    if (!audio) return

    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    const onError = () => setError(true)

    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('error', onError)

    return () => {
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('error', onError)
    }
  }, [ref])

  const toggle = () => {
    const audio = ref?.current
    if (!audio || error) return
    playing ? audio.pause() : audio.play().catch(() => setError(true))
  }

  return (
    <>
      <audio ref={ref} src={archivo} loop preload="auto" />
      {showBar && (
        <div className={`music-bar ${playing ? 'music-bar--playing' : ''}`}>
          <button
            type="button"
            className="music-bar__btn"
            onClick={toggle}
            disabled={error}
            aria-label={playing ? 'Pausar' : 'Reproducir'}
          >
            {playing ? '⏸' : '▶'}
          </button>
          <div className="music-bar__info">
            <span className="music-bar__title">{titulo}</span>
            <span className="music-bar__artist">{artista}</span>
          </div>
          {error && (
            <span className="music-bar__hint">Agrega public/audio/rara-bien.mp3</span>
          )}
        </div>
      )}
    </>
  )
})

export default MusicPlayer
