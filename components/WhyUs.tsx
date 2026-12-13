import { highlights } from "@/data";
import { trustArt } from "./illustrations/TrustIcons";

export default function WhyUs() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {highlights.map((h) => {
        const Art = trustArt[h.icon];
        return (
          <li key={h.text} className="flex items-center gap-4 rounded-card bg-soft p-5">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand p-2.5">
              <Art className="h-full w-full" />
            </span>
            <span className="font-semibold leading-snug">{h.text}</span>
          </li>
        );
      })}
    </ul>
  );
}