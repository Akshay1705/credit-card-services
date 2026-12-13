import { Keyboard, LockKeyhole, Receipt } from "lucide-react";
import { safetyTips } from "@/data";
import SafeArt from "./illustrations/SafeArt";

const icons = { lock: LockKeyhole, keypad: Keyboard, receipt: Receipt };

export default function SafePayments() {
  return (
    <section aria-labelledby="safe-heading" className="bg-accent text-navy">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 lg:grid-cols-[auto_1fr] lg:gap-14">
        <SafeArt className="mx-auto h-40 w-auto lg:h-56" />

        <div>
          <h2 id="safe-heading" className="text-3xl sm:text-4xl">
            Keep your card safe
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {safetyTips.map((tip) => {
              const Icon = icons[tip.icon];
              return (
                <li key={tip.title} className="rounded-card bg-white p-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg leading-snug">{tip.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-navy/75">{tip.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}