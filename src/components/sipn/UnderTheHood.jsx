import Reveal from '../Reveal'
import { notes, system } from '../../data/sipn'

function UnderTheHood() {
  return (
    <section className="section hood" id="engineering">
      <div className="wrap">
        <div className="section-head">
          <Reveal as="h2" className="display h2">
            Four things building it taught me.
          </Reveal>
        </div>

        <ol className="hood-notes">
          {notes.map((note, i) => (
            <Reveal as="li" key={note.title} delay={(i % 2) * 0.1}>
              <h4 className="display">{note.title}</h4>
              <p>{note.body}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal as="h3" className="display hood-sub">
          The whole system
        </Reveal>
        <ul className="hood-system">
          {system.map((part, i) => (
            <Reveal as="li" key={part.name} delay={i * 0.06}>
              <h4>{part.name}</h4>
              <p>{part.body}</p>
              <ul className="tags">
                {part.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default UnderTheHood
