import type { Highlight } from "@/data";

type P = { className?: string };

const base = { viewBox: "0 0 48 48", "aria-hidden": true, focusable: "false" } as const;

function ShieldArt({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M24 5 L40 11 V24 C40 33 33 40 24 43 C15 40 8 33 8 24 V11 Z" className="fill-white" />
      <path d="M16 24 l6 6 l11 -13" className="fill-none stroke-brand" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="38" cy="10" r="4" className="fill-accent" />
    </svg>
  );
}

function ReceiptTrustArt({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M11 4 H37 V44 L33 40 L29 44 L25 40 L21 44 L17 40 L13 44 L11 42 Z" className="fill-white" />
      <rect x="16" y="11" width="16" height="3.5" rx="1.75" className="fill-navy/25" />
      <rect x="16" y="18" width="10" height="3.5" rx="1.75" className="fill-navy/25" />
      <circle cx="24" cy="30" r="6" className="fill-success" />
      <path d="M21 30 l2.5 2.5 l4.5 -5" className="fill-none stroke-white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ClockArt({ className }: P) {
  return (
    <svg {...base} className={className}>
      <circle cx="24" cy="24" r="19" className="fill-none stroke-accent" strokeWidth="3" />
      <circle cx="24" cy="24" r="15" className="fill-white" />
      <path d="M24 14 V24 L31 28" className="fill-none stroke-navy" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="24" cy="24" r="2" className="fill-navy" />
    </svg>
  );
}

function BankArt({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M5 18 L24 6 L43 18 Z" className="fill-accent" />
      <rect x="10" y="21" width="6" height="16" rx="1.5" className="fill-white" />
      <rect x="21" y="21" width="6" height="16" rx="1.5" className="fill-white" />
      <rect x="32" y="21" width="6" height="16" rx="1.5" className="fill-white" />
      <rect x="6" y="39" width="36" height="5" rx="2" className="fill-accent" />
    </svg>
  );
}

export const trustArt: Record<Highlight["icon"], React.ComponentType<P>> = {
  shield: ShieldArt,
  receipt: ReceiptTrustArt,
  clock: ClockArt,
  bank: BankArt,
};