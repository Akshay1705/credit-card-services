type Props = { className?: string };

export default function FaqArt({ className }: Props) {
  return (
    <svg viewBox="0 0 200 150" className={className} aria-hidden="true" focusable="false">
      <circle cx="104" cy="76" r="62" className="fill-soft" />

      <rect x="28" y="18" width="92" height="64" rx="18" className="fill-accent stroke-navy" strokeWidth="3.5" />
      <path d="M52 82 L44 106 L76 82 Z" className="fill-accent stroke-navy" strokeWidth="3.5" strokeLinejoin="round" />
      <path
        d="M62 44 a14 14 0 1 1 20 13 q-6 3 -6 10"
        className="fill-none stroke-navy"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx="76" cy="75" r="4" className="fill-navy" />

      <rect x="96" y="70" width="78" height="54" rx="16" className="fill-brand stroke-navy" strokeWidth="3.5" />
      <path d="M150 124 L160 142 L132 124 Z" className="fill-brand stroke-navy" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M118 98 l9 9 l16 -19" className="fill-none stroke-white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />

      <circle cx="176" cy="30" r="9" className="fill-success stroke-navy" strokeWidth="3" />
      <circle cx="16" cy="118" r="6" className="fill-accent stroke-navy" strokeWidth="2.5" />
    </svg>
  );
}