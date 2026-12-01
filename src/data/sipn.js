export const APP_STORE_URL = 'https://apps.apple.com/us/app/sipn/id6743685990'
export const SIPN_SITE_URL = 'https://sipnapp.com/'

export const cafes = {
  tidewater: {
    id: 'tidewater',
    name: 'Tidewater Coffee',
    city: 'Corvallis, OR',
    rating: 4.8,
    reviews: 65,
    hours: '7am - 6pm',
    seats: 0.85,
    miles: 0.4,
    art: 0,
  },
  papercrane: {
    id: 'papercrane',
    name: 'Paper Crane Café',
    city: 'Corvallis, OR',
    rating: 4.6,
    reviews: 47,
    hours: '8am - 10pm',
    seats: 0.12,
    miles: 0.9,
    art: 1,
  },
  slowhour: {
    id: 'slowhour',
    name: 'Slow Hour Espresso',
    city: 'Albany, OR',
    rating: 4.5,
    reviews: 38,
    hours: '6am - 4pm',
    seats: 0.78,
    miles: 11,
    art: 2,
  },
  fernkettle: {
    id: 'fernkettle',
    name: 'Fern & Kettle',
    city: 'Philomath, OR',
    rating: 4.3,
    reviews: 29,
    hours: '8am - 8pm',
    seats: 0.5,
    miles: 5.2,
    art: 3,
  },
  nightowl: {
    id: 'nightowl',
    name: 'Night Owl Roasters',
    city: 'Corvallis, OR',
    rating: 4.7,
    reviews: 112,
    hours: '10am - 12am',
    seats: 0.55,
    miles: 1.3,
    art: 4,
  },
}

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
