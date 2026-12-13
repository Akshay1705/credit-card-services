// Keep these hex values in sync with :root in app/globals.css.
// Image routes (favicon, OG image) cannot read CSS variables.
export const brandColors = {
  brand: "#0756c9",
  accent: "#ffd429",
  navy: "#0d1b35",
  soft: "#f4f7fc",
  success: "#16a36a",
};

type Props = { size: number; rounded?: boolean };

// Logo mark: a yellow card with a green "paid" badge on navy.
// Swap this for the client's own logo when they have one.
export function BrandMark({ size, rounded = true }: Props) {
  const c = brandColors;
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx={rounded ? 14 : 0} fill={c.navy} />
      <rect x="9" y="17" width="44" height="30" rx="5" fill={c.accent} />
      <rect x="9" y="24" width="44" height="6" fill={c.navy} />
      <rect x="14" y="37" width="13" height="3.5" rx="1.75" fill={c.navy} fillOpacity="0.55" />
      <circle cx="47" cy="45" r="11" fill={c.success} stroke={c.navy} strokeWidth="3" />
      <path d="M42 45 l4 4 l7 -8" stroke="#ffffff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}