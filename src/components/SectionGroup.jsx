import Reveal from './Reveal'

export default function SectionGroup({ id, tag, title, desc, children }) {
  return (
    <Reveal>
      <section id={id} className="group">
        <header className="group__header">
          <span className="group__tag">{tag}</span>
          <h2 className="group__title">{title}</h2>
          {desc && <p className="group__desc">{desc}</p>}
        </header>
        <div className="group__body">{children}</div>
      </section>
    </Reveal>
  )
}
