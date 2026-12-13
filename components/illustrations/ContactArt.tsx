type Props = { className?: string };

export default function ContactArt({ className }: Props) {
  return (
    <svg viewBox="0 0 320 220" className={className} aria-hidden="true" focusable="false">
      <rect x="10" y="196" width="300" height="6" rx="3" className="fill-navy/15" />

      {/* shop body */}
      <rect x="50" y="70" width="220" height="126" rx="6" className="fill-white stroke-navy" strokeWidth="4" />

      {/* sign */}
      <rect x="100" y="14" width="120" height="34" rx="9" className="fill-navy" />
      <rect x="114" y="24" width="26" height="16" rx="3" className="fill-accent" />
      <rect x="114" y="29" width="26" height="4" className="fill-navy" />
      <rect x="148" y="24" width="56" height="5" rx="2.5" className="fill-white" />
      <rect x="148" y="34" width="36" height="4" rx="2" className="fill-white/50" />

      {/* awning */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <g key={i} className={i % 2 === 0 ? "fill-accent" : "fill-brand"}>
          <rect x={44 + i * 34} y="56" width="34" height="32" />
          <circle cx={61 + i * 34} cy="88" r="17" />
        </g>
      ))}

      {/* door */}
      <rect x="130" y="126" width="60" height="70" rx="6" className="fill-brand stroke-navy" strokeWidth="3" />
      <rect x="140" y="136" width="40" height="26" rx="4" className="fill-white/30" />
      <circle cx="178" cy="170" r="3.5" className="fill-accent" />

      {/* left window with receipt */}
      <rect x="66" y="116" width="48" height="52" rx="6" className="fill-soft stroke-navy" strokeWidth="3" />
      <path d="M80 124 H100 V158 L96 154 L90 158 L84 154 L80 158 Z" className="fill-white stroke-navy" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="90" cy="140" r="6" className="fill-success" />
      <path d="M87 140 l2 2 l4 -5" className="fill-none stroke-white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      {/* right window with card machine */}
      <rect x="206" y="116" width="48" height="52" rx="6" className="fill-soft stroke-navy" strokeWidth="3" />
      <rect x="219" y="124" width="22" height="36" rx="4" className="fill-navy" />
      <rect x="222" y="128" width="16" height="9" rx="2" className="fill-accent" />
      {[222, 229, 236].map((x) =>
        [142, 150].map((y) => <rect key={`${x}-${y}`} x={x - 1} y={y} width="5" height="4" rx="1" className="fill-white/40" />)
      )}

      {/* location pin */}
      <path
        d="M274 6 a16 16 0 0 1 16 16 c0 12 -16 28 -16 28 s-16 -16 -16 -28 a16 16 0 0 1 16 -16 z"
        className="fill-accent stroke-navy"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="274" cy="22" r="6" className="fill-navy" />
    </svg>
  );
}