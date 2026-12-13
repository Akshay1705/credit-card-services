type P = { className?: string };

const base = { viewBox: "0 0 120 96", "aria-hidden": true, focusable: "false" } as const;

function ChatArt({ className }: P) {
  return (
    <svg {...base} className={className}>
      <circle cx="60" cy="48" r="36" className="fill-brand" />
      <rect x="10" y="12" width="64" height="32" rx="12" className="fill-white" />
      <path d="M22 44 L17 57 L34 44 Z" className="fill-white" />
      <rect x="21" y="22" width="40" height="5" rx="2.5" className="fill-navy/25" />
      <rect x="21" y="31" width="26" height="5" rx="2.5" className="fill-navy/25" />
      <rect x="46" y="52" width="64" height="32" rx="12" className="fill-accent" />
      <path d="M98 84 L103 92 L88 84 Z" className="fill-accent" />
      <circle cx="68" cy="68" r="4" className="fill-navy" />
      <circle cx="80" cy="68" r="4" className="fill-navy" />
      <circle cx="92" cy="68" r="4" className="fill-navy" />
    </svg>
  );
}

function TagArt({ className }: P) {
  return (
    <svg {...base} className={className}>
      <circle cx="60" cy="48" r="36" className="fill-brand" />
      <path d="M38 43 q0 -22 20 -26" className="fill-none stroke-white" strokeWidth="3" strokeLinecap="round" />
      <path d="M26 22 a6 6 0 0 1 6 -6 H68 L96 48 L68 80 H32 a6 6 0 0 1 -6 -6 Z" className="fill-accent" />
      <circle cx="38" cy="48" r="5" className="fill-navy" />
      <circle cx="56" cy="40" r="5" className="fill-none stroke-navy" strokeWidth="3" />
      <circle cx="72" cy="56" r="5" className="fill-none stroke-navy" strokeWidth="3" />
      <line x1="74" y1="36" x2="54" y2="60" className="stroke-navy" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

function TapArt({ className }: P) {
  return (
    <svg {...base} className={className}>
      <circle cx="60" cy="48" r="36" className="fill-brand" />
      <rect x="58" y="34" width="44" height="56" rx="8" className="fill-white" />
      <rect x="64" y="40" width="32" height="14" rx="3" className="fill-navy" />
      <circle cx="80" cy="47" r="4" className="fill-success" />
      {[66, 78, 90].map((x) =>
        [60, 70, 80].map((y) => <rect key={`${x}-${y}`} x={x - 3} y={y} width="8" height="6" rx="2" className="fill-navy/25" />)
      )}
      <g transform="rotate(-12 46 28)">
        <rect x="22" y="12" width="46" height="28" rx="5" className="fill-accent" />
        <rect x="22" y="19" width="46" height="5" className="fill-navy" />
        <rect x="28" y="30" width="14" height="3" rx="1.5" className="fill-navy/60" />
      </g>
      <path d="M72 18 q8 8 0 18" className="fill-none stroke-white" strokeWidth="3" strokeLinecap="round" />
      <path d="M80 12 q13 12 0 30" className="fill-none stroke-white/60" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function ReceiptArt({ className }: P) {
  return (
    <svg {...base} className={className}>
      <circle cx="60" cy="48" r="36" className="fill-brand" />
      <path d="M32 10 H88 V84 L80 78 L72 84 L64 78 L56 84 L48 78 L40 84 L32 78 Z" className="fill-white" />
      <rect x="42" y="20" width="36" height="5" rx="2.5" className="fill-navy/25" />
      <rect x="42" y="30" width="22" height="5" rx="2.5" className="fill-navy/25" />
      <g transform="rotate(-10 60 56)">
        <circle cx="60" cy="56" r="15" className="fill-none stroke-success" strokeWidth="4" />
        <path d="M52 56 l6 6 l11 -12" className="fill-none stroke-success" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

// Matched to the steps in data/process.ts by position. Extra steps wrap around.
export const processArt: React.ComponentType<P>[] = [ChatArt, TagArt, TapArt, ReceiptArt];