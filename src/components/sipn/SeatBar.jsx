import { motion } from 'motion/react'
import './SeatBar.css'

export function seatLevel(value) {
  if (value == null) return { key: 'none', label: 'No recent reports' }
  if (value >= 0.66) return { key: 'high', label: 'High' }
  if (value >= 0.33) return { key: 'mid', label: 'Moderate' }
  return { key: 'low', label: 'Low' }
}

function SeatBar({ value, delay = 0 }) {
  const level = seatLevel(value)
  const width = value == null ? 0 : Math.max(value, 0.07) * 100

  return (
    <div className={`seatbar is-${level.key}`}>
      <motion.span
        initial={{ width: '0%' }}
        animate={{ width: `${width}%` }}
        transition={{ duration: 0.9, delay, ease: [0.2, 0.7, 0.2, 1] }}
      />
    </div>
  )
}

export default SeatBar
