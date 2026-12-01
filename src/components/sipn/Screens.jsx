import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  BookmarkIcon,
  CarIcon,
  CheckIcon,
  ChevronDown,
  ChevronLeft,
  ClockIcon,
  PeopleIcon,
  SearchIcon,
  StarIcon,
} from '../Icons'
import { cafes } from '../../data/sipn'
import CafeArt from './CafeArt'
import SeatBar, { seatLevel } from './SeatBar'

const ease = [0.2, 0.7, 0.2, 1]
const spring = { type: 'spring', stiffness: 320, damping: 30 }

function rise(i) {
  return {
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay: 0.12 + i * 0.07, ease },
  }
}

function useTicker(count, ms) {
  const [tick, setTick] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setTick((n) => (n + 1) % count), ms)
    return () => clearInterval(timer)
  }, [count, ms])

  return tick
}

function Stars({ rating, size = 11 }) {
  return (
    <span className="stars gold">
      {[1, 2, 3, 4, 5].map((n) => (
        <StarIcon key={n} size={size} className={n <= Math.round(rating) ? '' : 'off'} />
      ))}
    </span>
  )
}

function SeatLine({ value, label = 'Seat Availability:' }) {
  const level = seatLevel(value)
  return (
    <span className="row">
      <PeopleIcon size={11} /> {label} <b className={`seat-${level.key}`}>{level.label}</b>
    </span>
  )
}

function ShopCard({ cafe, index }) {
  return (
    <motion.div className="shop-card" {...rise(index)}>
      <div className="shop-card-art">
        <CafeArt variant={cafe.art} />
        <span className="row badge">
          <StarIcon size={9} className="gold" /> {cafe.rating} | {cafe.reviews} reviews
        </span>
        <span className="save blue">
          <BookmarkIcon size={11} filled />
        </span>
      </div>
      <div className="shop-card-body">
        <strong>{cafe.name}</strong>
        <small>{cafe.city}</small>
        <span className="row">
          <ClockIcon size={10} className="green" /> {cafe.hours}
        </span>
        <SeatLine value={cafe.seats} label="Seats:" />
        <SeatBar value={cafe.seats} delay={0.5 + index * 0.1} />
      </div>
    </motion.div>
  )
}

export function HomeScreen() {
  return (
    <div className="scr scr-home">
      <div className="home-head">
        <div className="row blue search-box">
          <SearchIcon size={15} /> Search Here
        </div>
      </div>
      <div className="scr-h">
        ⭐ Top Rated
        <u>See All</u>
      </div>
      <div className="card-row">
        <ShopCard cafe={cafes.tidewater} index={0} />
        <ShopCard cafe={cafes.papercrane} index={1} />
      </div>
      <div className="scr-h">
        Recommended For You
        <u>See All</u>
      </div>
      <div className="card-row">
        <ShopCard cafe={cafes.nightowl} index={2} />
        <ShopCard cafe={cafes.fernkettle} index={3} />
      </div>
      <div className="scr-h">Feed</div>
      <motion.div className="feed-item" {...rise(5)}>
        <span className="avatar">M</span>
        <div>
          <strong>Maya</strong>
          <small className="blue">Fern &amp; Kettle</small>
        </div>
        <Stars rating={5} />
      </motion.div>
    </div>
  )
}

export function ShopScreen() {
  const cafe = cafes.tidewater

  return (
    <div className="scr">
      <motion.div {...rise(0)}>
        <ChevronLeft size={18} />
        <h4>
          {cafe.name} <BookmarkIcon size={15} />
        </h4>
        <small className="row">
          {cafe.rating} <Stars rating={cafe.rating} /> ({cafe.reviews} reviews)
        </small>
      </motion.div>
      <motion.div className="row people" {...rise(1)}>
        <span className="avatar">M</span>
        <span className="avatar b">J</span>
        <span>
          <b>Maya</b>, <b>Jon</b> &amp; <b>5 others</b> have been here
        </span>
      </motion.div>
      <motion.div className="shop-photo" {...rise(2)}>
        <CafeArt variant={cafe.art} />
      </motion.div>
      <motion.div {...rise(3)}>
        <div className="shop-tabs">
          <span className="on blue">Overview</span>
          <span>Menu</span>
          <span>Directions</span>
          <span>Reviews</span>
        </div>
        <p className="shop-desc">Single-origin roasts, tea and pastries in a bright corner room.</p>
        <div className="shop-contact blue">
          <span>Website</span>
          <span>Call</span>
          <span>Email</span>
          <span>Instagram</span>
        </div>
        <div className="shop-hours">
          <div>
            <strong>Hours</strong>
            <span className="row">
              <span className="green">Open</span> until 6 PM
            </span>
          </div>
          <ChevronLeft size={16} className="blue" style={{ transform: 'rotate(180deg)' }} />
        </div>
      </motion.div>
    </div>
  )
}

const seatStates = [
  { value: 0.16, updated: 'Updated 50 minutes ago' },
  { value: 0.5, updated: 'Updated just now', toast: 'New report: seats opening up' },
  { value: 0.86, updated: 'Updated just now', toast: 'New report: plenty of seats' },
]

export function SeatPop() {
  const tick = useTicker(seatStates.length, 2600)
  const state = seatStates[tick]

  return (
    <motion.div
      className="seat-pop"
      initial={{ opacity: 0, scale: 0.88, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0, transition: { ...spring, delay: 0.35 } }}
      exit={{ opacity: 0, scale: 0.92, y: 12, transition: { duration: 0.2 } }}
    >
      <AnimatePresence>
        {state.toast && (
          <motion.span
            key={tick}
            className="seat-toast"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {state.toast}
          </motion.span>
        )}
      </AnimatePresence>
      <SeatLine value={state.value} />
      <SeatBar value={state.value} />
      <small>{state.updated}</small>
    </motion.div>
  )
}

const chips = ['Close Late', 'Trending', 'Open Now', 'Seating', 'Parking']
const chipOrder = ['Trending', 'Open Now', 'Seating', 'Close Late']
const chipResults = {
  Trending: ['nightowl', 'tidewater', 'papercrane'],
  'Open Now': ['tidewater', 'fernkettle', 'nightowl'],
  Seating: ['tidewater', 'slowhour', 'nightowl'],
  'Close Late': ['nightowl', 'papercrane', 'fernkettle'],
}

function Result({ cafe }) {
  return (
    <motion.div
      layout
      className="result"
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={spring}
    >
      <CafeArt variant={cafe.art} />
      <div className="result-body">
        <strong>{cafe.name}</strong>
        <span className="row">
          {cafe.city} • <CarIcon size={11} /> {cafe.miles} miles
        </span>
        <span className="row">
          <Stars rating={cafe.rating} size={10} /> {cafe.rating}
        </span>
        <span className="row">
          <b className="green">OPEN</b> {cafe.hours}
        </span>
        <SeatLine value={cafe.seats} />
        <SeatBar value={cafe.seats} delay={0.2} />
      </div>
      <span className="save blue">
        <BookmarkIcon size={12} />
      </span>
    </motion.div>
  )
}

export function SearchScreen() {
  const active = chipOrder[useTicker(chipOrder.length, 2600)]

  return (
    <div className="scr">
      <div className="row blue search-loc">
        <ChevronLeft size={18} />
        Corvallis, OR
        <ChevronDown size={13} />
      </div>
      <div className="row search-box gray">
        <SearchIcon size={13} /> coffee
      </div>
      <div className="search-kind">
        <span className="on">Shops</span>
        <span>Users</span>
      </div>
      <div className="chips">
        {chips.map((chip) => (
          <span key={chip} className={chip === active ? 'on' : ''}>
            {chip === active && <motion.i layoutId="chip" transition={spring} />}
            {chip}
          </span>
        ))}
      </div>
      <div className="scr-h">
        Popular View
        <span className="row today">
          Today <ChevronDown size={12} />
        </span>
      </div>
      <div className="results">
        <AnimatePresence mode="popLayout" initial={false}>
          {chipResults[active].map((id) => (
            <Result key={id} cafe={cafes[id]} />
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}

const pins = [
  { id: 'tidewater', x: 30, y: 36 },
  { id: 'papercrane', x: 60, y: 29 },
  { id: 'nightowl', x: 68, y: 53 },
  { id: 'fernkettle', x: 20, y: 62 },
  { id: 'slowhour', x: 50, y: 72 },
]

const streetRows = [-60, 2, 64, 126, 188, 250, 312, 374, 436, 498, 560, 622]
const streetCols = [-80, -22, 36, 94, 152, 210, 268, 326, 384]

function MapDrawing() {
  return (
    <svg className="map-svg" width="100%" height="100%" viewBox="0 0 282 548" preserveAspectRatio="xMidYMid slice">
      <rect width="282" height="548" fill="#edf1ea" />
      <g transform="rotate(-12 141 274)">
        <rect x="20" y="180" width="86" height="70" rx="10" fill="#cfe6c6" />
        <rect x="150" y="372" width="62" height="96" rx="10" fill="#cfe6c6" />
        <g stroke="#fff" strokeWidth="6">
          {streetRows.map((y) => (
            <path key={y} d={`M-120 ${y}H420`} />
          ))}
          {streetCols.map((x) => (
            <path key={x} d={`M${x} -120V700`} />
          ))}
        </g>
        <path d="M-120 281H420" stroke="#fbe7a1" strokeWidth="10" />
      </g>
      <path
        d="M262 -20C214 110 310 250 244 392S262 520 226 570"
        fill="none"
        stroke="#b6dbee"
        strokeWidth="44"
      />
      <path d="M196 236 302 214" stroke="#fbe7a1" strokeWidth="10" />
    </svg>
  )
}

export function MapScreen() {
  const selected = pins[useTicker(pins.length, 2400)].id
  const cafe = cafes[selected]

  return (
    <div className="scr scr-map">
      <MapDrawing />
      <div className="row blue map-pill">
        <SearchIcon size={12} /> Search this area
      </div>
      <i className="me" />
      {pins.map((pin, i) => (
        <motion.svg
          key={pin.id}
          viewBox="0 0 30 38"
          className={pin.id === selected ? 'pin on' : 'pin'}
          style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
          initial={{ y: -46, opacity: 0, scale: 0.6 }}
          animate={{ y: 0, opacity: 1, scale: pin.id === selected ? 1.3 : 1 }}
          transition={{ type: 'spring', stiffness: 380, damping: 16, delay: 0.2 + i * 0.09 }}
        >
          <path d="M15 37S2 23 2 14a13 13 0 0 1 26 0c0 9-13 23-13 23Z" />
          <circle cx="15" cy="14" r="5" fill="#fff" />
        </motion.svg>
      ))}
      <AnimatePresence mode="wait">
        <motion.div
          key={selected}
          className="map-card"
          initial={{ opacity: 0, x: 26 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -26 }}
          transition={{ duration: 0.25, ease }}
        >
          <CafeArt variant={cafe.art} />
          <div>
            <strong>{cafe.name}</strong>
            <small className="row">
              <StarIcon size={10} className="gold" /> {cafe.rating} · {cafe.miles} miles
            </small>
            <SeatLine value={cafe.seats} />
            <SeatBar value={cafe.seats} />
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

const swaps = [
  [1, 2],
  [0, 1],
  [2, 3],
  [1, 2],
]
const visited = ['tidewater', 'nightowl', 'slowhour']

export function ListScreen() {
  const [order, setOrder] = useState(['tidewater', 'nightowl', 'slowhour', 'fernkettle'])
  const [lifted, setLifted] = useState(null)
  const tick = useTicker(swaps.length, 2400)

  useEffect(() => {
    const [a, b] = swaps[tick]
    let drop

    const lift = setTimeout(() => {
      setOrder((current) => {
        const next = [...current]
        setLifted(next[b])
        next[a] = current[b]
        next[b] = current[a]
        return next
      })
      drop = setTimeout(() => setLifted(null), 700)
    }, 900)

    return () => {
      clearTimeout(lift)
      clearTimeout(drop)
    }
  }, [tick])

  return (
    <div className="scr">
      <motion.div {...rise(0)}>
        <ChevronLeft size={18} />
        <h4>Best study spots</h4>
        <div className="row people">
          <span className="avatar">M</span>
          <span className="avatar b">J</span>
          <small>Ranked · shared with Maya and Jon</small>
        </div>
      </motion.div>
      <div className="ranked">
        {order.map((id, i) => (
          <motion.div
            layout
            key={id}
            className={lifted === id ? 'rank lifted' : 'rank'}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0, scale: lifted === id ? 1.04 : 1 }}
            transition={spring}
          >
            <b className="blue">{i + 1}</b>
            <CafeArt variant={cafes[id].art} />
            <div>
              <strong>{cafes[id].name}</strong>
              <small>{cafes[id].city}</small>
            </div>
            {visited.includes(id) && (
              <span className="row been">
                <CheckIcon size={9} /> Been here
              </span>
            )}
          </motion.div>
        ))}
      </div>
      <motion.div className="list-actions blue" {...rise(5)}>
        <span>Add a shop</span>
        <span>Share</span>
      </motion.div>
    </div>
  )
}
