const repo = (name) => `https://github.com/baileydel/${name}`

export const cs290Ladder = [
  { n: 1, title: 'Browser tools', tech: 'Express, DevTools' },
  { n: 2, title: 'A static store site', tech: 'HTML, CSS' },
  { n: 3, title: 'Recursive deepEqual', tech: 'JavaScript, Jest' },
  { n: 4, title: 'Reducers and classes', tech: 'JavaScript, Jest' },
  { n: 5, title: 'Tables built from data', tech: 'DOM scripting' },
  { n: 6, title: 'A REST API for orders', tech: 'Express' },
  { n: 7, title: 'Users in a database', tech: 'MongoDB, Mongoose' },
  { n: 8, title: 'A tool shop front end', tech: 'React, Vite, Router' },
  { n: 9, title: 'A full-stack exercise tracker', tech: 'React, Express, MongoDB' },
]

export const courses = [
  {
    code: 'CS290',
    title: 'Web Development',
    body: 'Nine assignments that climb from plain HTML to a full-stack app. The last one is an exercise tracker: an Express and MongoDB API with request validation, and a React app for listing, adding, editing and deleting exercises. This site is built the way that course ended, with React and Vite.',
    tags: ['React', 'Express', 'MongoDB', 'Jest'],
    ladder: true,
  },
  {
    code: 'CS361',
    title: 'Software Engineering I',
    body: 'A team project built over sprints, with microservices shared between teammates. Mine was a Priority/Sorting service, built with two teammates: other programs send it a list over HTTP and get it back sorted by a field, by priority, or plain.',
    tags: ['Node.js', 'REST', 'Python', 'Agile'],
    links: [
      { label: 'Coursework', href: repo('cs361') },
      { label: 'Sorting microservice', href: repo('Priority-Sorting-Microservice') },
    ],
  },
  {
    code: 'CS340',
    title: 'Introduction to Databases',
    body: 'Bill’s PC Storage Network, a two-person project where I was technical lead. It’s a database for Pokémon trainers to manage their storage boxes and Pokédex entries: schema, sample data, queries and stored procedures in MySQL, driven from a Python program.',
    tags: ['MySQL', 'SQL', 'Python'],
    links: [
      { label: 'Coursework', href: repo('cs340') },
      { label: 'Project, step by step', href: repo('CS361-Group-47-Portfolio-Project') },
    ],
  },
  {
    code: 'CS271',
    title: 'Computer Architecture and Assembly Language',
    body: 'The final project reads a file of temperature readings that were stored backwards, converts the text to signed integers by hand with string primitives, and prints them in the right order. Written in x86 assembly for MASM.',
    tags: ['x86 assembly', 'MASM', 'Irvine32'],
    links: [{ label: 'Final project', href: repo('CS271-Final-Project') }],
  },
  {
    code: 'CS16x',
    title: 'C++ and data structures',
    body: 'Where I started: the introductory C++ sequence and data structures, CS161A through CS260.',
    tags: ['C++'],
  },
]
