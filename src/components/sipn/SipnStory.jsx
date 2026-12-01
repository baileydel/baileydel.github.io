import { storySteps } from '../../data/sipn'

function SipnStory() {
  return (
    <section className="story" aria-label="How Sipn works">
      <ol className="wrap story-stack">
        {storySteps.map((step) => (
          <li key={step.key} className="story-step is-active">
            <h3 className="display">{step.title}</h3>
            <p className="story-body">{step.body}</p>
            <p className="story-note">{step.note}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default SipnStory
