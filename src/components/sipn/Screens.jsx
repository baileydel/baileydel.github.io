import { motion } from 'motion/react'
import {
  BookmarkIcon,
  ClockIcon,
  PeopleIcon,
  SearchIcon,
  StarIcon,
} from '../Icons'
import { cafes } from '../../data/sipn'
import CafeArt from './CafeArt'
import SeatBar, { seatLevel } from './SeatBar'

const ease = [0.2, 0.7, 0.2, 1]

function rise(i) {
  return {
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay: 0.12 + i * 0.07, ease },
  }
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
