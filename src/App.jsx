import { useRef, useState } from 'react'
import { config } from './config'
import NavBar from './components/NavBar'
import StatsBar from './components/StatsBar'
import MusicPlayer from './components/MusicPlayer'
import Letter from './components/Letter'
import Timeline from './components/Timeline'
import ImageGallery from './components/ImageGallery'
import ReasonCards from './components/ReasonCards'
import CandleWish from './components/CandleWish'
import Confetti from './components/Confetti'
import StarsBackground from './components/StarsBackground'
import QuoteRotator from './components/QuoteRotator'
import Promises from './components/Promises'
import GiftBox from './components/GiftBox'
import LyricsCard from './components/LyricsCard'
import SectionGroup from './components/SectionGroup'
import ScrollProgress from './components/ScrollProgress'
import BackToTop from './components/BackToTop'
import AnniversaryCountdown from './components/AnniversaryCountdown'
import RandomMessage from './components/RandomMessage'
import FuturePlans from './components/FuturePlans'
import VideoSection from './components/VideoSection'
import './App.css'

function App() {
  const audioRef = useRef(null)
  const [started, setStarted] = useState(false)
  const [confettiKey, setConfettiKey] = useState(0)

  const triggerConfetti = () => setConfettiKey((k) => k + 1)

  const handleEnter = () => {
    audioRef.current?.play().catch(() => {})
    setStarted(true)
    triggerConfetti()
  }

  return (
    <>
      {!started ? (
        <div className="page page--intro">
          <StarsBackground />
          <section className="intro">
            <p className="intro__label intro__label--fade">{config.introLabel}</p>
            <h1 className="intro__title intro__title--fade">Tengo algo para ti</h1>
            <button type="button" className="btn-primary intro__btn" onClick={handleEnter}>
              Entrar
            </button>
          </section>
        </div>
      ) : (
        <div className="page">
          <ScrollProgress />
          <StarsBackground />
          <Confetti burst={confettiKey} />
          <NavBar />

          <header id="inicio" className="hero">
            <div className="hero__glow" aria-hidden="true" />
            <p className="hero__label hero__anim">Cumpleaños #{config.edad}</p>
            <h1 className="hero__title hero__anim">
              {config.titulo}, <span>{config.apodo}</span>
            </h1>
            <p className="hero__subtitle hero__anim">{config.subtitulo}</p>
            <StatsBar
              edad={config.edad}
              aniosNovios={config.aniosNovios}
              fechaInicio={config.fechaInicio}
            />
            <AnniversaryCountdown
              mes={config.aniversario.mes}
              dia={config.aniversario.dia}
            />
            <QuoteRotator frases={config.frases} />
          </header>

          <main className="layout">
            <SectionGroup
              id="carta"
              tag="Para ti"
              title="De mi corazón"
              desc="Una carta y un mensaje solo para ti"
            >
              <Letter texto={config.carta} />
              <RandomMessage mensajes={config.mensajesRandom} />
            </SectionGroup>

            <SectionGroup
              id="video"
              tag="Especial"
              title="Un video para ti"
              desc="Algo que preparé con el corazón"
            >
              <VideoSection
                archivo={config.video.archivo}
                titulo={config.video.titulo}
                descripcion={config.video.descripcion}
              />
            </SectionGroup>

            <SectionGroup
              id="historia"
              tag="Nosotros"
              title="Nuestra historia"
              desc="Tres años que valen oro, desde el 19 de noviembre"
            >
              <Timeline items={config.timeline} fechaInicio={config.fechaInicio} />
            </SectionGroup>

            <SectionGroup
              id="sentimientos"
              tag="Lo que siento"
              title="Por qué te elijo"
              desc="Promesas y razones que llevo dentro"
            >
              <div className="grid-2">
                <Promises items={config.promesas} />
                <ReasonCards razones={config.razones} />
              </div>
            </SectionGroup>

            <SectionGroup
              id="recuerdos"
              tag="Recuerdos"
              title="Momentos que guardo"
              desc="Fotos y la canción que nos representa"
            >
              <ImageGallery fotos={config.fotos} />
              <LyricsCard
                titulo={config.musica.titulo}
                artista={config.musica.artista}
                versos={config.versosCancion}
              />
            </SectionGroup>

            <SectionGroup
              id="celebrar"
              tag="Celebrar"
              title="Tu día especial"
              desc="Sopla la vela y abre tu regalo"
            >
              <div className="grid-2 grid-2--celebrate">
                <CandleWish onBlow={triggerConfetti} />
                <GiftBox mensaje={config.regalo.mensaje} onOpen={triggerConfetti} />
              </div>
            </SectionGroup>

            <SectionGroup
              id="planes"
              tag="Futuro"
              title="Lo que viene"
              desc="Planes y sueños que quiero cumplir contigo"
            >
              <FuturePlans planes={config.planesFuturo} />
            </SectionGroup>
          </main>

          <footer className="footer">
            <p className="footer__text">{config.firma}</p>
            <p className="footer__date">19 · 11 · 2022 — ∞</p>
          </footer>

          <BackToTop />
        </div>
      )}

      <MusicPlayer
        ref={audioRef}
        archivo={config.musica.archivo}
        titulo={config.musica.titulo}
        artista={config.musica.artista}
        showBar={started}
      />
    </>
  )
}

export default App
