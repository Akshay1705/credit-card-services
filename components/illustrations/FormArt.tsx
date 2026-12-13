type Props = { className?: string };

export default function FormArt({ className }: Props) {
  return (
    <svg viewBox="0 0 360 280" className={className} aria-hidden="true" focusable="false">
      <circle cx="180" cy="140" r="118" className="fill-white/10" />
      <circle cx="180" cy="140" r="132" className="fill-none stroke-white/30" strokeWidth="2" strokeDasharray="4 9" />

      {/* phone */}
      <rect x="120" y="30" width="120" height="220" rx="22" className="fill-navy" />
      <rect x="127" y="37" width="106" height="206" rx="16" className="fill-soft" />
      <rect x="133" y="43" width="94" height="26" rx="9" className="fill-success" />
      <circle cx="149" cy="56" r="7" className="fill-white" />
      <rect x="162" y="51" width="40" height="5" rx="2.5" className="fill-white" />
      <rect x="162" y="60" width="26" height="4" rx="2" className="fill-white/60" />

      <rect x="136" y="82" width="70" height="30" rx="10" className="fill-white" />
      <rect x="144" y="90" width="52" height="5" rx="2.5" className="fill-navy/20" />
      <rect x="144" y="100" width="32" height="5" rx="2.5" className="fill-navy/20" />
      <rect x="154" y="122" width="72" height="30" rx="10" className="fill-accent" />
      <rect x="162" y="130" width="54" height="5" rx="2.5" className="fill-navy/70" />
      <rect x="162" y="140" width="36" height="5" rx="2.5" className="fill-navy/70" />
      <rect x="136" y="162" width="54" height="24" rx="10" className="fill-white" />
      <rect x="144" y="171" width="38" height="5" rx="2.5" className="fill-navy/20" />

      <rect x="136" y="206" width="66" height="26" rx="13" className="fill-white stroke-navy/20" strokeWidth="1.5" />
      <circle cx="214" cy="219" r="12" className="fill-accent" />
      <path d="M209 219 H219 M215 214 L220 219 L215 224" className="fill-none stroke-navy" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* envelope */}
      <g transform="rotate(8 280 90)">
        <rect x="238" y="62" width="84" height="58" rx="8" className="fill-white stroke-navy" strokeWidth="3" />
        <path d="M238 72 L280 100 L322 72" className="fill-none stroke-navy" strokeWidth="3" strokeLinejoin="round" />
      </g>
      <circle cx="322" cy="60" r="17" className="fill-success stroke-navy" strokeWidth="3" />
      <path d="M314 60 l6 6 l11 -12" className="fill-none stroke-white" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M96 40 q60 -34 130 -4" className="fill-none stroke-white/60" strokeWidth="2.5" strokeDasharray="2 8" strokeLinecap="round" />

      {/* coins and sparkles */}
      <circle cx="74" cy="92" r="20" className="fill-accent stroke-navy" strokeWidth="3" />
      <circle cx="74" cy="92" r="11" className="fill-none stroke-navy" strokeWidth="2" />
      <circle cx="96" cy="206" r="14" className="fill-accent stroke-navy" strokeWidth="3" />
      <circle cx="300" cy="210" r="16" className="fill-accent stroke-navy" strokeWidth="3" />
      <path d="M0 -11 Q0 0 11 0 Q0 0 0 11 Q0 0 -11 0 Q0 0 0 -11 Z" transform="translate(52 150)" className="fill-white" />
      <path d="M0 -11 Q0 0 11 0 Q0 0 0 11 Q0 0 -11 0 Q0 0 0 -11 Z" transform="translate(316 150) scale(1.2)" className="fill-white" />
    </svg>
  );
}