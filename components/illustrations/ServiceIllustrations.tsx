import type { ServiceIcon } from "@/data";

type P = { className?: string };

const base = { viewBox: "0 0 64 64", "aria-hidden": true, focusable: "false" } as const;

export function TransferArt({ className }: P) {
  return (
    <svg {...base} className={className}>
      <rect x="4" y="8" width="32" height="21" rx="4" className="fill-white" />
      <rect x="4" y="14" width="32" height="5" className="fill-navy" />
      <rect x="9" y="22" width="10" height="3" rx="1.5" className="fill-navy/40" />
      <path d="M20 33 Q20 46 33 46" className="fill-none stroke-accent" strokeWidth="3" strokeLinecap="round" />
      <path d="M29 41 L34 46 L29 51" className="fill-none stroke-accent" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M37 36 L49 25 L61 36 Z" className="fill-accent" />
      <rect x="41" y="38" width="4" height="12" rx="1" className="fill-white" />
      <rect x="47" y="38" width="4" height="12" rx="1" className="fill-white" />
      <rect x="53" y="38" width="4" height="12" rx="1" className="fill-white" />
      <rect x="37" y="52" width="24" height="5" rx="1.5" className="fill-accent" />
    </svg>
  );
}

export function CashArt({ className }: P) {
  return (
    <svg {...base} className={className}>
      <rect x="4" y="10" width="34" height="22" rx="4" className="fill-white" />
      <rect x="4" y="16" width="34" height="5" className="fill-navy" />
      <rect x="9" y="25" width="12" height="3" rx="1.5" className="fill-navy/40" />
      <rect x="22" y="28" width="38" height="24" rx="4" className="fill-accent stroke-navy" strokeWidth="2.5" />
      <circle cx="41" cy="40" r="6" className="fill-none stroke-navy" strokeWidth="2.5" />
      <circle cx="28" cy="34" r="1.8" className="fill-navy" />
      <circle cx="54" cy="46" r="1.8" className="fill-navy" />
      <circle cx="53" cy="15" r="7" className="fill-accent" />
      <circle cx="53" cy="15" r="3.5" className="fill-none stroke-navy" strokeWidth="1.8" />
    </svg>
  );
}

export function BillArt({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M14 6 H50 V58 L44 53 L38 58 L32 53 L26 58 L20 53 L14 58 Z" className="fill-white" />
      <rect x="21" y="13" width="22" height="4" rx="2" className="fill-navy/30" />
      <rect x="21" y="20" width="14" height="4" rx="2" className="fill-navy/30" />
      <circle cx="32" cy="38" r="10" className="fill-success" />
      <path d="M27 38 l4 4 l7 -8" className="fill-none stroke-white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function BellArt({ className }: P) {
  return (
    <svg {...base} className={className}>
      <rect x="8" y="12" width="40" height="40" rx="6" className="fill-white" />
      <path d="M8 24 V18 a6 6 0 0 1 6 -6 H42 a6 6 0 0 1 6 6 V24 Z" className="fill-accent" />
      <rect x="16" y="6" width="4" height="10" rx="2" className="fill-white stroke-navy" strokeWidth="2" />
      <rect x="36" y="6" width="4" height="10" rx="2" className="fill-white stroke-navy" strokeWidth="2" />
      {[16, 26, 36].map((x) =>
        [33, 43].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2.5" className="fill-navy/25" />)
      )}
      <circle cx="50" cy="30" r="2.5" className="fill-accent" />
      <path
        d="M50 32 c-8 0 -10 7 -10 12 v5 l-3 4 h26 l-3 -4 v-5 c0 -5 -2 -12 -10 -12 z"
        className="fill-accent stroke-navy"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="50" cy="57.5" r="3" className="fill-accent stroke-navy" strokeWidth="2" />
    </svg>
  );
}

export function ScoreArt({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M8 40 A24 24 0 0 1 56 40" className="fill-none stroke-white/30" strokeWidth="8" strokeLinecap="round" />
      <path d="M8 40 A24 24 0 0 1 48.97 23.03" className="fill-none stroke-accent" strokeWidth="8" strokeLinecap="round" />
      <line x1="32" y1="40" x2="43.3" y2="28.7" className="stroke-white" strokeWidth="4" strokeLinecap="round" />
      <circle cx="32" cy="40" r="5" className="fill-white" />
      <rect x="18" y="50" width="6" height="7" rx="1.5" className="fill-white/50" />
      <rect x="29" y="47" width="6" height="10" rx="1.5" className="fill-white/75" />
      <rect x="40" y="44" width="6" height="13" rx="1.5" className="fill-success" />
    </svg>
  );
}

export const serviceArt: Record<ServiceIcon, React.ComponentType<P>> = {
  transfer: TransferArt,
  cash: CashArt,
  bill: BillArt,
  bell: BellArt,
  score: ScoreArt,
};