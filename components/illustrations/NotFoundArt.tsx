type Props = { className?: string };

export default function NotFoundArt({ className }: Props) {
  return (
    <svg viewBox="0 0 440 360" className={className} aria-hidden="true" focusable="false">
      <circle cx="220" cy="180" r="150" className="fill-brand" />
      <circle cx="220" cy="180" r="164" className="fill-none stroke-white/30" strokeWidth="2" strokeDasharray="4 9" />

      {/* card machine showing a question mark */}
      <g transform="translate(150 66)">
        <rect width="110" height="190" rx="16" className="fill-white stroke-navy" strokeWidth="4" />
        <rect x="12" y="14" width="86" height="58" rx="8" className="fill-navy" />
        <path d="M42 34 a13 13 0 1 1 20 11 q-7 4 -7 11" className="fill-none stroke-accent" strokeWidth="6" strokeLinecap="round" />
        <circle cx="55" cy="64" r="3.5" className="fill-accent" />
        {[14, 44, 74].map((x) =>
          [86, 110, 134].map((y) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="24" height="18" rx="5" className="fill-navy/15" />
          ))
        )}
        <rect x="14" y="162" width="36" height="12" rx="6" className="fill-success" />
        <rect x="58" y="162" width="38" height="12" rx="6" className="fill-accent" />
      </g>

      {/* magnifier */}
      <circle cx="320" cy="216" r="44" className="fill-white/25 stroke-accent" strokeWidth="9" />
      <line x1="352" y1="248" x2="394" y2="290" className="stroke-accent" strokeWidth="13" strokeLinecap="round" />
      <path d="M305 201 l30 30 M335 201 l-30 30" className="fill-none stroke-white" strokeWidth="6" strokeLinecap="round" />

      {/* lost card */}
      <g transform="translate(40 236) rotate(-18)">
        <rect width="100" height="64" rx="9" className="fill-accent stroke-navy" strokeWidth="3" />
        <rect y="12" width="100" height="9" className="fill-navy" />
        <rect x="10" y="40" width="30" height="4" rx="2" className="fill-navy/60" />
      </g>
      <path d="M118 236 q10 -40 40 -52" className="fill-none stroke-white/60" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />

      <circle cx="84" cy="96" r="16" className="fill-accent stroke-navy" strokeWidth="3" />
      <circle cx="84" cy="96" r="8" className="fill-none stroke-navy" strokeWidth="2" />
      <circle cx="390" cy="104" r="12" className="fill-accent stroke-navy" strokeWidth="3" />
      <path d="M0 -11 Q0 0 11 0 Q0 0 0 11 Q0 0 -11 0 Q0 0 0 -11 Z" transform="translate(300 60)" className="fill-white" />
      <path d="M0 -11 Q0 0 11 0 Q0 0 0 11 Q0 0 -11 0 Q0 0 0 -11 Z" transform="translate(110 150) scale(0.8)" className="fill-white" />
    </svg>
  );
}