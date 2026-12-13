type Props = { className?: string };

function Sparkle({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <path
      d="M0 -12 Q0 0 12 0 Q0 0 0 12 Q0 0 -12 0 Q0 0 0 -12 Z"
      transform={`translate(${x} ${y}) scale(${s})`}
      className="fill-white"
    />
  );
}

function Coin({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} className="fill-accent stroke-navy" strokeWidth="3" />
      <circle cx={x} cy={y} r={r * 0.55} className="fill-none stroke-navy" strokeWidth="2" />
    </g>
  );
}

export default function HeroScene({ className }: Props) {
  return (
    <svg
      viewBox="0 0 480 380"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {/* backdrop */}
      <circle cx="240" cy="185" r="165" className="fill-brand" />
      <circle
        cx="240"
        cy="185"
        r="178"
        className="fill-none stroke-white/30"
        strokeWidth="2"
        strokeDasharray="4 9"
      />

      {/* phone */}
      <rect x="40" y="70" width="118" height="200" rx="20" className="fill-navy" />
      <rect x="45" y="75" width="108" height="190" rx="15" className="fill-soft" />
      <rect x="51" y="81" width="96" height="24" rx="8" className="fill-success" />
      <circle cx="65" cy="93" r="6" className="fill-white" />
      <rect x="76" y="88" width="40" height="5" rx="2.5" className="fill-white" />
      <rect x="76" y="96" width="26" height="4" rx="2" className="fill-white/60" />

      <rect x="52" y="116" width="72" height="32" rx="10" className="fill-white" />
      <rect x="60" y="124" width="54" height="5" rx="2.5" className="fill-navy/20" />
      <rect x="60" y="134" width="34" height="5" rx="2.5" className="fill-navy/20" />

      <rect x="70" y="158" width="76" height="32" rx="10" className="fill-accent" />
      <rect x="78" y="166" width="58" height="5" rx="2.5" className="fill-navy/70" />
      <rect x="78" y="176" width="38" height="5" rx="2.5" className="fill-navy/70" />

      <rect x="52" y="200" width="56" height="24" rx="10" className="fill-white" />
      <rect x="60" y="209" width="40" height="5" rx="2.5" className="fill-navy/20" />

      <rect x="51" y="234" width="96" height="24" rx="12" className="fill-white" />
      <circle cx="134" cy="246" r="8" className="fill-success" />

      {/* card machine */}
      <rect x="318" y="130" width="112" height="170" rx="16" className="fill-navy" />
      <rect x="330" y="144" width="88" height="46" rx="8" className="fill-soft" />
      <circle cx="374" cy="167" r="14" className="fill-success" />
      <path
        d="M367 167 l5 5 l10 -11"
        className="fill-none stroke-white"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {[200, 226, 252].map((y) =>
        [330, 362, 394].map((x) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="24" height="18" rx="5" className="fill-white/20" />
        ))
      )}
      <rect x="330" y="276" width="40" height="12" rx="6" className="fill-success" />
      <rect x="378" y="276" width="40" height="12" rx="6" className="fill-accent" />

      {/* tapped card */}
      <g transform="rotate(-14 372 102)">
        <rect x="312" y="64" width="120" height="76" rx="11" className="fill-accent stroke-navy" strokeWidth="4" />
        <rect x="324" y="82" width="22" height="17" rx="3.5" className="fill-white stroke-navy" strokeWidth="2" />
        <path d="M356 84 q6 6 0 12" className="fill-none stroke-navy" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M362 81 q9 9 0 18" className="fill-none stroke-navy" strokeWidth="2.5" strokeLinecap="round" />
        {[324, 346, 368, 390].map((x) => (
          <rect key={x} x={x} y="114" width="16" height="4" rx="2" className="fill-navy/70" />
        ))}
        <rect x="324" y="124" width="40" height="4" rx="2" className="fill-navy/40" />
      </g>
      <path d="M300 78 q-8 16 0 32" className="fill-none stroke-white/70" strokeWidth="3" strokeLinecap="round" />
      <path d="M290 70 q-14 24 0 48" className="fill-none stroke-white/70" strokeWidth="3" strokeLinecap="round" />

      {/* check badge */}
      <circle cx="236" cy="112" r="24" className="fill-success stroke-navy" strokeWidth="4" />
      <path
        d="M225 112 l8 8 l14 -16"
        className="fill-none stroke-white"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* coins */}
      <Coin x={104} y={46} r={17} />
      <Coin x={210} y={38} r={12} />
      <Coin x={446} y={252} r={16} />
      <rect x="190" y="278" width="84" height="16" rx="8" className="fill-accent stroke-navy" strokeWidth="3" />
      <rect x="196" y="262" width="84" height="16" rx="8" className="fill-accent stroke-navy" strokeWidth="3" />
      <rect x="186" y="246" width="84" height="16" rx="8" className="fill-accent stroke-navy" strokeWidth="3" />

      {/* sparkles */}
      <Sparkle x={150} y={26} s={1} />
      <Sparkle x={458} y={170} s={1.2} />
      <Sparkle x={278} y={222} s={0.9} />
    </svg>
  );
}