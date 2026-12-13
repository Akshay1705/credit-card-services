type Props = { className?: string };

// Building skyline that fills any width at a fixed height.
// Side buildings repeat as a pattern. The bank stays centered and is never cropped.
// Give it a height with a class, for example "h-24".
const tile: [x: number, w: number, h: number][] = [
  [4, 60, 50],
  [74, 44, 80],
  [128, 56, 60],
  [194, 40, 92],
  [244, 66, 56],
  [320, 48, 76],
  [378, 56, 48],
  [444, 30, 70],
];

export default function Skyline({ className }: Props) {
  return (
    <svg className={className} aria-hidden="true" focusable="false">
      <defs>
        {/* Tile is 480 x 120 and drawn at 0.8 scale, so the strip is 96px tall */}
        <pattern
          id="skyline-tile"
          width="480"
          height="120"
          patternUnits="userSpaceOnUse"
          patternTransform="scale(0.8)"
        >
          {tile.map(([x, w, h]) => (
            <rect
              key={x}
              x={x}
              y={120 - h}
              width={w}
              height={h}
              className="fill-white/5 stroke-white/25"
              strokeWidth="2"
            />
          ))}
        </pattern>
      </defs>

      <rect width="100%" height="100%" fill="url(#skyline-tile)" />

      {/* Bank, centered. The nested svg puts its origin at the horizontal middle. */}
      <svg x="50%" y="0" width="1" height="1" overflow="visible">
        <g transform="scale(0.8)">
          {/* clears the pattern behind the bank */}
          <rect x="-120" y="0" width="240" height="120" className="fill-navy" />

          <path d="M-80 70 L0 36 L80 70 Z" className="fill-white/5 stroke-white/40" strokeWidth="2" strokeLinejoin="round" />
          {[-68, -44, -20, 4, 28, 52].map((x) => (
            <rect key={x} x={x} y="74" width="10" height="34" className="fill-white/10 stroke-white/30" strokeWidth="1.5" />
          ))}
          <rect x="-86" y="108" width="172" height="6" className="fill-white/5 stroke-white/40" strokeWidth="2" />
          <rect x="-94" y="114" width="188" height="6" className="fill-white/5 stroke-white/40" strokeWidth="2" />
          <circle cx="0" cy="58" r="6" className="fill-accent" />
        </g>
      </svg>
    </svg>
  );
}