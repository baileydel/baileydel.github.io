import { BellIcon, MapIcon, SearchIcon, UserIcon } from '../Icons'
import './Phone.css'

const tabs = [
  { id: 'search', label: 'Search', Icon: SearchIcon },
  { id: 'map', label: 'Map', Icon: MapIcon },
  { id: 'notification', label: 'Notification', Icon: BellIcon },
  { id: 'profile', label: 'Profile', Icon: UserIcon },
]

function Phone({ tab = 'search', lightStatus = false, overlay, children }) {
  return (
    <div className="phone">
      <div className="phone-body">
        <div className="phone-screen">
          <div className={`phone-status${lightStatus ? ' is-light' : ''}`}>
            <span>9:41</span>
            <i className="phone-island" />
            <svg width="46" height="11" viewBox="0 0 46 11" fill="currentColor">
              <rect y="7" width="3" height="4" rx="1" />
              <rect x="5" y="5" width="3" height="6" rx="1" />
              <rect x="10" y="3" width="3" height="8" rx="1" />
              <rect x="15" y="1" width="3" height="10" rx="1" />
              <rect x="25" y="1" width="21" height="10" rx="3" />
            </svg>
          </div>

          <div className="phone-content">{children}</div>

          <div className="phone-tabs">
            {tabs.map(({ id, label, Icon }) => (
              <span key={id} className={id === tab ? 'blue' : ''}>
                <Icon size={19} />
                {id === 'notification' && <em>2</em>}
                {label}
              </span>
            ))}
          </div>
          <i className="phone-home" />
        </div>
      </div>
      {overlay}
    </div>
  )
}

export default Phone
