import { storySteps } from '../../data/sipn'
import Phone from './Phone'
import { SeatPop, ShopScreen } from './Screens'

function SipnStory() {
  return (
    <section className="story" aria-label="How Sipn works">
      <div className="wrap story-grid">
        <ol className="story-steps">
          {storySteps.map((step) => (
            <li key={step.key} className="story-step is-active">
              <h3 className="display">{step.title}</h3>
              <p className="story-body">{step.body}</p>
              <p className="story-note">{step.note}</p>
            </li>
          ))}
        </ol>

        <div className="story-stage">
          <div className="story-disc" aria-hidden="true" />
          <div className="story-phone" aria-hidden="true">
            <Phone overlay={<SeatPop />}>
              <ShopScreen />
            </Phone>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SipnStory
