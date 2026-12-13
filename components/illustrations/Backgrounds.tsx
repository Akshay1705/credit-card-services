type P = { className?: string };

// Set the color with a text class, for example text-white/10
export function DotGrid({ className }: P) {
  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        backgroundImage: "radial-gradient(currentColor 1.5px, transparent 1.5px)",
        backgroundSize: "22px 22px",
      }}
    />
  );
}

// Quarter-circle outline connector, taken from your reference design
export function CurveConnector({ className }: P) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <path
        d="M2 200 V82 A80 80 0 0 1 82 2 H200"
        className="fill-none stroke-current"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CoinScatter({ className }: P) {
  return (
    <svg viewBox="0 0 200 120" className={className} aria-hidden="true" focusable="false">
      <circle cx="44" cy="74" r="20" className="fill-accent stroke-navy" strokeWidth="3" />
      <circle cx="44" cy="74" r="11" className="fill-none stroke-navy" strokeWidth="2" />
      <circle cx="104" cy="40" r="13" className="fill-accent stroke-navy" strokeWidth="3" />
      <circle cx="154" cy="88" r="17" className="fill-accent stroke-navy" strokeWidth="3" />
      <circle cx="154" cy="88" r="9" className="fill-none stroke-navy" strokeWidth="2" />
      <path d="M0 -11 Q0 0 11 0 Q0 0 0 11 Q0 0 -11 0 Q0 0 0 -11 Z" transform="translate(150 28)" className="fill-white" />
      <path d="M0 -11 Q0 0 11 0 Q0 0 0 11 Q0 0 -11 0 Q0 0 0 -11 Z" transform="translate(84 100) scale(0.8)" className="fill-white" />
    </svg>
  );
}