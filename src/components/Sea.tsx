/** A band of sea from y down, with waves that repeat every 360, so that a drift by 360 has no seam. */
function wave(y: number, height: number, bottom: number) {
  let path = `M-360 ${y}`
  let side = -1
  for (let x = -360; x < 1860; x += 180) {
    path += ` Q${x + 90} ${y + side * height * 2} ${x + 180} ${y}`
    side = -side
  }
  return `${path} L1980 ${bottom} L-360 ${bottom} Z`
}

export function Wave({ y, height, bottom, ...rest }: { y: number; height: number; bottom: number; className: string; fill: string }) {
  return <path d={wave(y, height, bottom)} {...rest} />
}

export function Duck({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="animate-bob">
        <path d="M54 -135 C72 -136 82 -122 85 -104" fill="none" stroke="#d94f49" strokeWidth="10" strokeLinecap="round" />
        <path
          d="M-92 -8 C-120 -34 -128 -58 -120 -66 C-96 -56 -70 -50 -40 -50 L30 -50 C74 -50 96 -26 92 6 C88 42 52 60 0 60 C-52 60 -84 34 -92 -8 Z"
          fill="#ffe588"
        />
        <circle cx="52" cy="-82" r="50" fill="#ffe588" />
        <path d="M94 -92 C116 -96 136 -90 140 -80 C134 -68 112 -62 92 -66 Z" fill="#fb923c" />
        <circle cx="76" cy="-94" r="7" fill="#1b2547" />
        <path d="M-56 -14 C-30 -30 22 -28 34 -8 C22 22 -36 26 -56 -14 Z" fill="#fbcf5a" />
        <path d="M62 -134.5 C39 -137 28 -114 30 -84" fill="none" stroke="#ff6961" strokeWidth="11" />
        <ellipse cx="32" cy="-76" rx="18" ry="23" fill="#d94f49" />
        <ellipse cx="28" cy="-76" rx="16" ry="21" fill="#ff6961" />
        <ellipse cx="26" cy="-76" rx="7" ry="10" fill="#ff9a94" />
      </g>
    </g>
  )
}

/** Two waves. `floor` is the color of the last one, so that it runs into what is below. */
function Waves({ floor }: { floor: string }) {
  return (
    <>
      <Wave y={60} height={13} bottom={260} className="animate-drift" fill="#4a90c2" />
      <Wave y={105} height={12} bottom={260} className="animate-drift-back" fill={floor} />
    </>
  )
}

/** The end of a mint screen. */
export function Sea({ floor, className }: { floor: string; className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 1440 150" preserveAspectRatio="xMidYMax slice" className={`block w-full ${className}`}>
      <Waves floor={floor} />
    </svg>
  )
}

/** The same with the duck on it, for the last slide. */
export function DuckAtSea({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" className={`block w-full ${className}`}>
      <Duck x={720} y={196} />
      <g transform="translate(0 160)">
        <Waves floor="#25477a" />
      </g>
    </svg>
  )
}
