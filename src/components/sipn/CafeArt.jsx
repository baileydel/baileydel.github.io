const palettes = [
  { table: '#c9a27a', grain: '#b98d63', dish: '#f7f2ea', coffee: '#7a4a2b', foam: '#f3e3cc', extra: '#d9a55a' },
  { table: '#dcd6cc', grain: '#c8c0b4', dish: '#ffffff', coffee: '#5b3a26', foam: '#ebd9c0', extra: '#b5533c' },
  { table: '#46545a', grain: '#3a474c', dish: '#e8ecea', coffee: '#8a5a36', foam: '#f5e8d3', extra: '#1f2a2e' },
  { table: '#a9b9a0', grain: '#97a98e', dish: '#fbf7f0', coffee: '#6b4226', foam: '#f1dfc6', extra: '#4d7a55' },
  { table: '#3a2f3f', grain: '#2f2634', dish: '#efe7f3', coffee: '#946038', foam: '#f6e7cf', extra: '#e9c9a0' },
]

function Croissant({ color, dish }) {
  return (
    <g>
      <circle cx="126" cy="34" r="22" fill={dish} />
      <path d="M112 38c2-12 14-18 26-12-8 0-14 6-14 14-4-4-8-4-12-2Z" fill={color} />
    </g>
  )
}

function Book({ color }) {
  return (
    <g transform="rotate(-8 124 62)">
      <rect x="98" y="44" width="27" height="38" rx="2" fill="#fff" />
      <rect x="125" y="44" width="27" height="38" rx="2" fill="#f4efe6" />
      <path d="M103 53h17M103 60h17M103 67h12M130 53h17M130 60h17M130 67h13" stroke={color} strokeWidth="1.6" opacity="0.55" />
    </g>
  )
}

function Laptop({ color }) {
  return (
    <g transform="rotate(10 130 30)">
      <rect x="100" y="-6" width="80" height="52" rx="5" fill={color} />
      <rect x="106" y="0" width="68" height="40" rx="2" fill="#6f8792" />
    </g>
  )
}

function Plant({ color }) {
  return (
    <g>
      <circle cx="128" cy="36" r="15" fill="#7a5a43" />
      <ellipse cx="118" cy="26" rx="12" ry="6" fill={color} transform="rotate(-30 118 26)" />
      <ellipse cx="138" cy="24" rx="12" ry="6" fill={color} transform="rotate(35 138 24)" />
      <ellipse cx="130" cy="44" rx="12" ry="6" fill={color} transform="rotate(80 130 44)" />
    </g>
  )
}

function IcedDrink({ color }) {
  return (
    <g>
      <circle cx="126" cy="38" r="19" fill="#fff" opacity="0.9" />
      <circle cx="126" cy="38" r="15" fill={color} />
      <rect x="130" y="18" width="4" height="26" rx="2" fill="#fff" transform="rotate(24 132 30)" />
    </g>
  )
}

const extras = [Croissant, Book, Laptop, Plant, IcedDrink]

function CafeArt({ variant = 0 }) {
  const p = palettes[variant]
  const Extra = extras[variant]

  return (
    <svg width="100%" height="100%" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice">
      <rect width="160" height="100" fill={p.table} />
      <path d="M-10 22h180M-10 50h180M-10 78h180" stroke={p.grain} strokeWidth="1.5" />
      <Extra color={p.extra} dish={p.dish} />
      <ellipse cx="61" cy="58" rx="34" ry="33" opacity="0.14" />
      <circle cx="58" cy="54" r="33" fill={p.dish} />
      <rect x="78" y="49" width="20" height="10" rx="5" fill="#fff" transform="rotate(-28 58 54)" />
      <circle cx="58" cy="54" r="25" fill="#fff" />
      <circle cx="58" cy="54" r="21" fill={p.coffee} />
      <path d="M58 41c11 2 13 15 0 26c-13-11-11-24 0-26Z" fill={p.foam} />
      <path d="M58 45v18" stroke={p.coffee} strokeWidth="1.2" opacity="0.6" />
    </svg>
  )
}

export default CafeArt
