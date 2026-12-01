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

export const notes = [
  {
    title: 'A shipped build can’t be patched.',
    body: 'Once a version of the app is on someone’s phone, the API has to keep working for it. An unrecognized value in one response once broke search for every installed build. Since then, new filters and options ship as data the app already knows how to draw, and every payload change is checked against old builds before it goes out.',
  },
  {
    title: 'New shops have to prove themselves.',
    body: 'Anyone can add a coffee shop. The API looks the name up near the dropped pin, compares the two with accents and punctuation stripped so “Tierra Mía Coffee Co.” still matches, and turns the evidence into a score. Strong matches publish at once and the rest wait for a person.',
  },
  {
    title: 'Deploys check themselves.',
    body: 'Pushing to the development branch starts a GitHub Actions run that updates the server, reloads it and waits for the health endpoint to answer. If it doesn’t, the run puts the previous version back. Releasing to production stays a manual step.',
  },
  {
    title: 'Photos are screened before they’re stored.',
    body: 'Review and profile photos pass through Google Cloud Vision’s SafeSearch on the way in. Anything it flags is rejected before it reaches storage, with a rule loose enough that a close-up of a latte doesn’t get caught.',
  },
]

export const system = [
  {
    name: 'iOS app',
    stack: ['Swift', 'SwiftUI', 'MapKit'],
    body: 'Search, map, shop pages, reviews, collections, onboarding and settings, with unit and UI tests.',
  },
  {
    name: 'API',
    stack: ['Node.js', 'Express', 'MongoDB'],
    body: 'Three layers: 18 route modules over 30 services over a data layer. Firebase handles sign-in.',
  },
  {
    name: 'Admin dashboard',
    stack: ['React', 'TypeScript', 'Tailwind'],
    body: 'Where shops, reviews, the home screen layout, notifications and releases are managed.',
  },
  {
    name: 'Discord bot',
    stack: ['discord.js'],
    body: 'Testers file issues with a slash command and it lands in the API. New TestFlight builds get their own thread.',
  },
  {
    name: 'Deploys',
    stack: ['GitHub Actions', 'AWS EC2'],
    body: 'Push to deploy, with a health check and an automatic rollback.',
  },
]
