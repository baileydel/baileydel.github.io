import { APP_STORE_URL } from '../../data/sipn'

function AppStoreBadge() {
  return (
    <a href={APP_STORE_URL}>
      <img src="/sipn/app-store-badge.svg" width="150" height="50" alt="Download on the App Store" />
    </a>
  )
}

export default AppStoreBadge
