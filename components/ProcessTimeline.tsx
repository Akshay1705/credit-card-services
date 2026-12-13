import { Check } from "lucide-react";
import { processSteps } from "@/data";
import { processArt } from "./illustrations/ProcessArt";

export default function ProcessTimeline() {
  return (
    <ol className="relative ml-5 space-y-10 border-l-4 border-accent">
      {processSteps.map((step, i) => {
        const Art = processArt[i % processArt.length];
        return (
          <li key={step.title} className="relative pl-9">
            <span className="absolute -left-[22px] top-0 flex h-10 w-10 items-center justify-center rounded-full bg-accent text-navy">
              <Check className="h-5 w-5" aria-hidden="true" />
            </span>

            <div className="flex items-center justify-between gap-5">
              <div>
                <h3 className="text-xl">{step.title}</h3>
                <p className="mt-1 text-navy/70">{step.text}</p>
              </div>
              <div className="hidden h-24 w-28 shrink-0 rounded-card bg-navy p-1.5 sm:block">
                <Art className="h-full w-full" />
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}