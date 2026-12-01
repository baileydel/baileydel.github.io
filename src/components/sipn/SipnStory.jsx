import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'motion/react'
import useMediaQuery from '../../hooks/useMediaQuery'
import { storySteps } from '../../data/sipn'
import Phone from './Phone'
import { HomeScreen, ListScreen, MapScreen, SearchScreen, SeatPop, ShopScreen } from './Screens'

const screens = {
  home: { Screen: HomeScreen, tab: 'search', lightStatus: true },
  shop: { Screen: ShopScreen, Overlay: SeatPop, tab: 'search' },
  search: { Screen: SearchScreen, tab: 'search' },
  map: { Screen: MapScreen, tab: 'map' },
  lists: { Screen: ListScreen, tab: 'profile' },
}

function StepCopy({ step }) {
  return (
    <>
      <h3 className="display">{step.title}</h3>
      <p className="story-body">{step.body}</p>
      <p className="story-note">{step.note}</p>
    </>
  )
}

function PinnedStory() {
  const [active, setActive] = useState(0)
  const stepRefs = useRef([])
  const stageRef = useRef(null)

  useEffect(() => {
    let observer
    const watch = () => {
      observer?.disconnect()
      const stage = stageRef.current
      const line = Math.round(parseFloat(getComputedStyle(stage).top) + stage.offsetHeight * 0.62)
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActive(Number(entry.target.dataset.index))
          })
        },
        { rootMargin: `-${line}px 0px -${window.innerHeight - line - 1}px 0px` },
      )
      stepRefs.current.forEach((el) => el && observer.observe(el))
    }
    watch()
    window.addEventListener('resize', watch)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', watch)
    }
  }, [])

  const { key } = storySteps[active]
  const { Screen, Overlay, tab, lightStatus } = screens[key]

  return (
    <div className="wrap story-grid">
      <ol className="story-steps">
        {storySteps.map((step, i) => (
          <li
            key={step.key}
            data-index={i}
            ref={(el) => (stepRefs.current[i] = el)}
            className={`story-step${i === active ? ' is-active' : ''}`}
          >
            <StepCopy step={step} />
          </li>
        ))}
      </ol>

      <div className="story-stage" ref={stageRef}>
        <div className="story-disc" aria-hidden="true" />
        <div className="story-phone" aria-hidden="true">
          <Phone
            tab={tab}
            lightStatus={lightStatus}
            overlay={<AnimatePresence>{Overlay && <Overlay key={key} />}</AnimatePresence>}
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={key}
                className="scr-layer"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
              >
                <Screen />
              </motion.div>
            </AnimatePresence>
          </Phone>
        </div>
        <ul className="story-dots" aria-hidden="true">
          {storySteps.map((step, i) => (
            <li key={step.key} className={i === active ? 'on' : ''} />
          ))}
        </ul>
      </div>
    </div>
  )
}

function StackedStep({ step }) {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.35 })
  const { Screen, Overlay, tab, lightStatus } = screens[step.key]

  return (
    <li className="story-step is-active">
      <StepCopy step={step} />
      <div className="story-phone" ref={ref} aria-hidden="true">
        <Phone
          tab={tab}
          lightStatus={lightStatus}
          overlay={<AnimatePresence>{inView && Overlay && <Overlay />}</AnimatePresence>}
        >
          {inView && <Screen />}
        </Phone>
      </div>
    </li>
  )
}

function SipnStory() {
  const wide = useMediaQuery('(min-width: 900px)')

  return (
    <section className="story" aria-label="How Sipn works">
      {wide ? (
        <PinnedStory />
      ) : (
        <ol className="wrap story-stack">
          {storySteps.map((step) => (
            <StackedStep key={step.key} step={step} />
          ))}
        </ol>
      )}
    </section>
  )
}

export default SipnStory
