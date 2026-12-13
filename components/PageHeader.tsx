import { CoinScatter, CurveConnector, DotGrid } from "./illustrations/Backgrounds";

type Props = {
  title: string;
  intro?: string;
};

export default function PageHeader({ title, intro }: Props) {
  return (
    <section className="on-dark relative overflow-hidden bg-navy text-white">
      <DotGrid className="pointer-events-none absolute right-0 top-0 h-40 w-64 text-white/10" />
      <CurveConnector className="pointer-events-none absolute -bottom-px left-0 hidden h-32 w-32 text-white/15 sm:block" />
      <CoinScatter className="pointer-events-none absolute bottom-3 right-6 hidden h-28 w-auto sm:block" />

      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <h1 className="text-4xl sm:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/80">{intro}</p>}
      </div>
    </section>
  );
}