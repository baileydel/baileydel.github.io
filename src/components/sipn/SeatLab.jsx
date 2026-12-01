import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { PeopleIcon } from '../Icons'
import Reveal from '../Reveal'
import SeatBar, { seatLevel } from './SeatBar'

const WINDOW = 120
const SPAN = 180

const options = [
  { label: 'Plenty of seats', value: 0.9 },
  { label: 'About half full', value: 0.5 },
  { label: 'Packed', value: 0.1 },
]

const seed = [
  { id: 1, value: 0.9, age: 105 },
  { id: 2, value: 0.25, age: 70 },
  { id: 3, value: 0.3, age: 38 },
  { id: 4, value: 0.15, age: 12 },
]

function ago(minutes) {
  if (minutes === 0) return 'just now'
  if (minutes < 60) return `${minutes} minutes ago`
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return `${hours} hr${rest ? ` ${rest} min` : ''} ago`
}

function SeatLab() {
  const [reports, setReports] = useState(seed)
  const [nextId, setNextId] = useState(seed.length + 1)

  const counted = reports.filter((r) => r.age <= WINDOW)
  const average = counted.length ? counted.reduce((sum, r) => sum + r.value, 0) / counted.length : null
  const level = seatLevel(average)
  const newest = counted.length ? Math.min(...counted.map((r) => r.age)) : null

  const addReport = (value) => {
    setReports((current) => [...current, { id: nextId, value, age: 0 }])
    setNextId((n) => n + 1)
  }

  const passTime = () => {
    setReports((current) => current.map((r) => ({ ...r, age: r.age + 30 })).filter((r) => r.age <= SPAN))
  }

  return (
    <section className="section lab">
      <div className="wrap split">
        <div className="stack">
          <Reveal as="h2" className="display h2">
            Report a seat.
          </Reveal>
          <Reveal as="p" className="lede">
            This is the rule the API uses, running in your browser. Each report is a number from
            packed to empty. The app shows the average of every report from the last two hours, and
            older ones stop counting.
          </Reveal>

          <Reveal className="stack">
            <strong>You&rsquo;re in the café. How full is it?</strong>
            <div className="actions">
              {options.map((option) => (
                <button key={option.label} className="button ghost" onClick={() => addReport(option.value)}>
                  <i className={`dot is-${seatLevel(option.value).key}`} />
                  {option.label}
                </button>
              ))}
            </div>
            <div className="actions">
              <button className="button ghost" onClick={passTime}>
                Let 30 minutes pass
              </button>
              <button className="button ghost" onClick={() => setReports(seed)}>
                Start over
              </button>
            </div>
          </Reveal>
        </div>

        <Reveal className="lab-panel">
          <div className="lab-card" aria-live="polite">
            <span className="lab-card-title">
              <PeopleIcon size={20} /> Seat Availability: <b className={`seat-${level.key}`}>{level.label}</b>
            </span>
            <SeatBar value={average} />
            <span>
              {counted.length
                ? `Average of ${counted.length} report${counted.length === 1 ? '' : 's'} · updated ${ago(newest)}`
                : 'Nobody has reported in the last two hours, so the app shows nothing.'}
            </span>
          </div>

          <div className="lab-chart" aria-hidden="true">
            <div className="lab-zones">
              <span style={{ width: `${((SPAN - WINDOW) / SPAN) * 100}%` }}>too old</span>
              <span>counted: the last 2 hours</span>
            </div>
            <div className="lab-y">
              <span>empty</span>
              <span>packed</span>
            </div>
            <div className="lab-plot">
              <div className="lab-old" style={{ width: `${((SPAN - WINDOW) / SPAN) * 100}%` }} />
              {average != null && (
                <motion.div
                  className={`lab-avg seat-${level.key}`}
                  initial={false}
                  animate={{ top: `${(1 - average) * 100}%` }}
                  transition={{ type: 'spring', stiffness: 160, damping: 20 }}
                >
                  <span>average</span>
                </motion.div>
              )}
              <AnimatePresence>
                {reports.map((r) => (
                  <motion.i
                    key={r.id}
                    className={`dot is-${r.age <= WINDOW ? seatLevel(r.value).key : 'none'}`}
                    initial={{ scale: 0, left: `${(1 - r.age / SPAN) * 100}%`, top: `${(1 - r.value) * 100}%` }}
                    animate={{ scale: 1, left: `${(1 - r.age / SPAN) * 100}%`, top: `${(1 - r.value) * 100}%` }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 22 }}
                  />
                ))}
              </AnimatePresence>
            </div>
            <div className="lab-ticks">
              <span>3 hr ago</span>
              <span>2 hr ago</span>
              <span>1 hr ago</span>
              <span>now</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default SeatLab
