type Props = { className?: string };

export default function ServicesArt({ className }: Props) {
  return (
    <svg viewBox="0 0 360 140" className={className} aria-hidden="true" focusable="false">
      {/* fanned cards */}
      <g transform="translate(40 66) rotate(-16)">
        <rect width="120" height="76" rx="10" className="fill-brand stroke-white/40" strokeWidth="2" />
        <rect y="16" width="120" height="12" className="fill-navy/50" />
        <rect x="12" y="52" width="40" height="5" rx="2.5" className="fill-white/70" />
      </g>
      <g transform="translate(96 40) rotate(-3)">
        <rect width="120" height="76" rx="10" className="fill-white" />
        <rect y="16" width="120" height="12" className="fill-navy" />
        <rect x="12" y="52" width="40" height="5" rx="2.5" className="fill-navy/40" />
      </g>
      <g transform="translate(148 38) rotate(12)">
        <rect width="120" height="76" rx="10" className="fill-accent stroke-navy" strokeWidth="3" />
        <rect y="16" width="120" height="12" className="fill-navy" />
        <rect x="12" y="52" width="40" height="5" rx="2.5" className="fill-navy/60" />
        <rect x="76" y="48" width="28" height="14" rx="4" className="fill-white stroke-navy" strokeWidth="2" />
      </g>

      {/* arrow trail to coins */}
      <path d="M284 84 q22 -44 52 -26" className="fill-none stroke-white/50" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
      <path d="M328 52 l10 6 l-12 4" className="fill-none stroke-white/70" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="322" cy="104" r="17" className="fill-accent stroke-navy" strokeWidth="3" />
      <circle cx="322" cy="104" r="9" className="fill-none stroke-navy" strokeWidth="2" />
      <circle cx="288" cy="116" r="11" className="fill-accent stroke-navy" strokeWidth="3" />
      <path d="M0 -10 Q0 0 10 0 Q0 0 0 10 Q0 0 -10 0 Q0 0 0 -10 Z" transform="translate(26 36)" className="fill-white" />
      <path d="M0 -10 Q0 0 10 0 Q0 0 0 10 Q0 0 -10 0 Q0 0 0 -10 Z" transform="translate(300 20) scale(0.8)" className="fill-white" />
    </svg>
  );
}