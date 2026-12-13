type Props = { className?: string };

export default function ProcessScene({ className }: Props) {
  return (
    <svg viewBox="0 0 520 420" className={className} aria-hidden="true" focusable="false">
      <circle cx="260" cy="210" r="196" className="fill-brand/10" />
      <circle cx="260" cy="210" r="206" className="fill-none stroke-brand/30" strokeWidth="2" strokeDasharray="4 9" />

      {/* journey path */}
      <path
        d="M70 95 C150 25 270 35 330 105 C385 168 255 185 190 235 C165 255 175 300 230 320 C300 345 370 335 425 310"
        className="fill-none stroke-brand"
        strokeWidth="4"
        strokeDasharray="2 12"
        strokeLinecap="round"
      />

      {/* 1: phone chat */}
      <g transform="translate(30 40)">
        <rect width="80" height="130" rx="14" className="fill-navy" />
        <rect x="5" y="5" width="70" height="120" rx="10" className="fill-white" />
        <rect x="10" y="10" width="60" height="16" rx="6" className="fill-success" />
        <circle cx="20" cy="18" r="4" className="fill-white" />
        <rect x="28" y="15" width="26" height="4" rx="2" className="fill-white" />
        <rect x="10" y="34" width="44" height="20" rx="8" className="fill-navy/10" />
        <rect x="26" y="60" width="44" height="20" rx="8" className="fill-accent" />
        <rect x="10" y="86" width="34" height="16" rx="7" className="fill-navy/10" />
        <circle cx="62" cy="110" r="6" className="fill-success" />
      </g>

      {/* 2: price tag */}
      <g transform="translate(270 50) scale(1.4)">
        <path d="M0 6 a6 6 0 0 1 6 -6 H42 L70 32 L42 64 H6 a6 6 0 0 1 -6 -6 Z" className="fill-accent stroke-navy" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="12" cy="32" r="4.5" className="fill-navy" />
        <circle cx="30" cy="22" r="5" className="fill-none stroke-navy" strokeWidth="3" />
        <circle cx="46" cy="42" r="5" className="fill-none stroke-navy" strokeWidth="3" />
        <line x1="48" y1="18" x2="28" y2="46" className="stroke-navy" strokeWidth="3.5" strokeLinecap="round" />
      </g>

      {/* 3: card machine and tapped card */}
      <g transform="translate(110 215)">
        <rect width="90" height="120" rx="12" className="fill-navy" />
        <rect x="9" y="10" width="72" height="32" rx="6" className="fill-soft" />
        <circle cx="45" cy="26" r="10" className="fill-success" />
        <path d="M40 26 l4 4 l8 -9" className="fill-none stroke-white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        {[10, 36, 62].map((x) =>
          [52, 70, 88].map((y) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="18" height="12" rx="4" className="fill-white/20" />
          ))
        )}
        <rect x="10" y="106" width="30" height="8" rx="4" className="fill-success" />
        <rect x="48" y="106" width="32" height="8" rx="4" className="fill-accent" />
      </g>
      <g transform="translate(112 162) rotate(-14)">
        <rect width="72" height="44" rx="7" className="fill-accent stroke-navy" strokeWidth="3" />
        <rect y="10" width="72" height="7" className="fill-navy" />
        <rect x="8" y="28" width="22" height="4" rx="2" className="fill-navy/60" />
      </g>
      <path d="M200 176 q10 12 0 26" className="fill-none stroke-brand" strokeWidth="3" strokeLinecap="round" />

      {/* 4: stamped receipt */}
      <g transform="translate(380 250)">
        <path
          d="M0 0 H90 V120 L81 112 L72 120 L63 112 L54 120 L45 112 L36 120 L27 112 L18 120 L9 112 L0 120 Z"
          className="fill-white stroke-navy"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <rect x="14" y="14" width="46" height="6" rx="3" className="fill-navy/25" />
        <rect x="14" y="26" width="30" height="6" rx="3" className="fill-navy/25" />
        <circle cx="45" cy="70" r="18" className="fill-success" />
        <path d="M36 70 l7 7 l13 -15" className="fill-none stroke-white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* coins and sparkles */}
      <circle cx="70" cy="330" r="17" className="fill-accent stroke-navy" strokeWidth="3" />
      <circle cx="70" cy="330" r="9" className="fill-none stroke-navy" strokeWidth="2" />
      <circle cx="476" cy="130" r="14" className="fill-accent stroke-navy" strokeWidth="3" />
      <rect x="238" y="372" width="72" height="14" rx="7" className="fill-accent stroke-navy" strokeWidth="3" />
      <rect x="244" y="358" width="72" height="14" rx="7" className="fill-accent stroke-navy" strokeWidth="3" />
      <path d="M0 -11 Q0 0 11 0 Q0 0 0 11 Q0 0 -11 0 Q0 0 0 -11 Z" transform="translate(190 60)" className="fill-brand" />
      <path d="M0 -11 Q0 0 11 0 Q0 0 0 11 Q0 0 -11 0 Q0 0 0 -11 Z" transform="translate(470 220) scale(1.2)" className="fill-brand" />
    </svg>
  );
}