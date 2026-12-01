export const GITHUB_USER = 'baileydel'

export const projects = [
  {
    repo: 'duely',
    name: 'duely',
    kind: 'Web app',
    blurb:
      'An assignment planner for students. Add what’s due, pick the day you’ll work on each one, and check them off. A React front end talks to a Flask API backed by SQLite.',
    tags: ['React', 'Vite', 'Flask', 'SQLite'],
    language: 'JavaScript',
  },
  {
    repo: 'SocietySim',
    name: 'SocietySim',
    kind: 'Simulation',
    blurb:
      'A 2D village simulation. Villagers farm, bake, chop trees, mine, eat and sleep on their own while you watch, speed up time and give the occasional order. An unfinished prototype.',
    tags: ['Java', 'LWJGL', 'OpenGL'],
    language: 'Java',
  },
  {
    repo: 'structures-1.18.2',
    name: 'Custom Villages',
    kind: 'Minecraft mod',
    blurb:
      'Adds new village structures to world generation, plus a wand for placing and moving structure pieces, previewed on the client and synced over custom network packets.',
    tags: ['Java', 'Forge 1.18.2', 'World generation'],
    language: 'Java',
  },
  {
    repo: 'amazon-job-scanner',
    name: 'Amazon Job Scanner',
    kind: 'Command-line tool',
    blurb:
      'Checks for warehouse shift openings near a location once a minute and reports what changed since the last check, in the console or as a Discord message.',
    tags: ['Node.js', 'Discord'],
    language: 'JavaScript',
  },
  {
    repo: 'tickettracker-discord',
    name: 'Ticket Tracker',
    kind: 'Discord bot',
    blurb:
      'Watches a task channel for a checkmark reaction on a thread, then moves the finished thread into a channel for completed work so the task list stays short.',
    tags: ['JavaScript', 'discord.js'],
    language: 'JavaScript',
  },
  {
    repo: 'MD5-CC',
    name: 'MD5-CC',
    kind: 'Command-line tool',
    blurb:
      'Finds duplicate files in a folder and its subfolders by hashing each one, then packs the duplicates into a zip file. I wrote it to clean up my backups.',
    tags: ['Java', 'Hashing'],
    language: 'Java',
  },
  {
    repo: 'WidgetsApp',
    name: 'WidgetsApp',
    kind: 'Windows desktop app',
    blurb:
      'Save websites as shortcut tiles and open each one in its own small window, using an embedded Chromium browser.',
    tags: ['C#', 'WinForms', 'CefSharp'],
    language: 'C#',
  },
  {
    repo: 'baileydel.github.io',
    name: 'Portfolio',
    kind: 'baileydel.github.io',
    blurb:
      'The page you’re looking at. One scrolling page built with React and Vite, with the Sipn walkthrough animated in the browser.',
    tags: ['React', 'Vite', 'CSS'],
    language: 'JavaScript',
  },
]

export const languageColors = {
  JavaScript: '#d9b400',
  Java: '#b07219',
  Python: '#3572a5',
  'C#': '#178600',
  Assembly: '#6e4c13',
  HTML: '#e34c26',
}
