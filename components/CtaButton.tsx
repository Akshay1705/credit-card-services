import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline";
  external?: boolean;
  className?: string;
};

export default function CtaButton({
  href,
  children,
  variant = "solid",
  external = false,
  className = "",
}: Props) {
  const base =
    "inline-flex min-h-12 items-center gap-3 rounded-full py-1.5 pl-6 pr-1.5 text-base font-semibold transition active:scale-[0.98]";
  const tone =
    variant === "solid"
      ? "bg-accent text-navy"
      : "border-2 border-white/40 text-white hover:border-accent";
  const arrowTone =
    variant === "solid" ? "bg-navy text-accent" : "bg-white/15 text-white";

  const content = (
    <>
      {children}
      <span className={`flex h-9 w-9 items-center justify-center rounded-full ${arrowTone}`}>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </span>
    </>
  );

  const classes = `${base} ${tone} ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}