type Props = { className?: string };

export default function SafeArt({ className }: Props) {
  return (
    <svg viewBox="0 0 240 200" className={className} aria-hidden="true" focusable="false">
      <circle cx="120" cy="104" r="86" className="fill-white/50" />

      {/* card behind */}
      <g transform="translate(18 112) rotate(-12)">
        <rect width="112" height="70" rx="10" className="fill-brand stroke-navy" strokeWidth="3" />
        <rect y="14" width="112" height="11" className="fill-navy" />
        <rect x="12" y="46" width="36" height="5" rx="2.5" className="fill-white/80" />
      </g>

      {/* shield and lock */}
      <path
        d="M120 22 L172 42 V94 C172 128 150 150 120 162 C90 150 68 128 68 94 V42 Z"
        className="fill-navy"
      />
      <path d="M110 88 V80 a10 10 0 0 1 20 0 V88" className="fill-none stroke-accent" strokeWidth="5" strokeLinecap="round" />
      <rect x="102" y="88" width="36" height="30" rx="6" className="fill-accent" />
      <circle cx="120" cy="101" r="4" className="fill-navy" />
      <rect x="118" y="103" width="4" height="9" rx="2" className="fill-navy" />

      {/* OTP bubble, crossed out */}
      <g transform="translate(142 12)">
        <rect width="82" height="42" rx="13" className="fill-white stroke-navy" strokeWidth="3" />
        <path d="M18 42 L12 56 L32 42 Z" className="fill-white stroke-navy" strokeWidth="3" strokeLinejoin="round" />
        {[18, 34, 50, 66].map((x) => (
          <circle key={x} cx={x} cy="21" r="4.5" className="fill-navy" />
        ))}
      </g>
      <circle cx="218" cy="62" r="13" className="fill-accent stroke-navy" strokeWidth="3" />
      <line x1="210" y1="70" x2="226" y2="54" className="stroke-navy" strokeWidth="3.5" strokeLinecap="round" />

      <path d="M0 -10 Q0 0 10 0 Q0 0 0 10 Q0 0 -10 0 Q0 0 0 -10 Z" transform="translate(40 50)" className="fill-white" />
      <circle cx="206" cy="160" r="10" className="fill-brand stroke-navy" strokeWidth="2.5" />
    </svg>
  );
}