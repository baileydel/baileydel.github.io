export const APP_STORE_URL = 'https://apps.apple.com/us/app/sipn/id6743685990'
export const SIPN_SITE_URL = 'https://sipnapp.com/'

export const stats = [
  { value: 1250, suffix: '+', label: 'commits to the iOS app' },
  { value: 298, label: 'Swift files' },
  { value: 75, label: 'API endpoints' },
  { value: 20, suffix: 'k', label: 'lines of backend JavaScript' },
]

export const storySteps = [
  {
    key: 'home',
    title: 'Start with what’s good nearby.',
    body: 'The home screen opens on top-rated shops, picks for you, and what the people you follow just reviewed.',
    note: 'The server assembles this screen. Its sections can be rearranged or scheduled from the admin dashboard without shipping a new build.',
  },
  {
    key: 'shop',
    title: 'Know if there’s a seat before you go.',
    body: 'People in the café report how full it is. Everyone else sees a single bar: high, moderate or low, and how long ago it was updated.',
    note: 'The bar is the average of the reports from the last two hours, so it follows the room instead of one person’s guess.',
  },
  {
    key: 'search',
    title: 'Filter down to the café you need right now.',
    body: 'Open now, open late, trending, room to sit. Tap a filter and the list re-sorts around it.',
    note: 'Filters arrive from the API as data. Adding one is a backend change, not an App Store release.',
  },
  {
    key: 'map',
    title: 'See the whole neighborhood.',
    body: 'Every shop is a pin. Tap one for its rating and seats, or pan somewhere new and search that area.',
    note: 'The app asks only for the pins inside the visible part of the map, so panning across a city stays quick.',
  },
  {
    key: 'lists',
    title: 'Keep score.',
    body: 'Save shops into collections, rank your favorites, mark the ones you’ve been to, and follow friends to see where they go.',
    note: 'Collections can be shared, and private accounts approve their followers first.',
  },
]
