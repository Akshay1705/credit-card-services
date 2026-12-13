import { Plus } from "lucide-react";
import { faqs } from "@/data";

export default function Faq() {
  return (
    <div className="divide-y divide-navy/10 rounded-card border border-navy/15 bg-surface">
      {faqs.map((f) => (
        <details key={f.q} className="group p-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
            {f.q}
            <Plus
              className="h-5 w-5 shrink-0 text-brand transition group-open:rotate-45"
              aria-hidden="true"
            />
          </summary>
          <p className="mt-3 leading-relaxed text-navy/75">{f.a}</p>
        </details>
      ))}
    </div>
  );
}