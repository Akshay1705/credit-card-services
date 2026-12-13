import { Check } from "lucide-react";
import { charges, services } from "@/data";

// Sizes use cqw units, a percentage of the HeroArt width.
// The receipt scales together with the scene on any screen height.
export default function ReceiptCard() {
  const service = services.find((s) => s.id === "bill-payment") ?? services[0];
  const chargesText = charges.showRate ? charges.rate : "Told upfront";

  return (
    <div className="rounded-[5cqw] bg-accent p-[4.2cqw] text-navy shadow-2xl">
      <p className="font-semibold text-navy/70 [font-size:max(11px,2.6cqw)]">Sample receipt</p>
      <p className="mt-[0.5cqw] font-heading font-extrabold leading-snug [font-size:max(14px,3.8cqw)]">
        {service.title}
      </p>

      <dl className="mt-[3cqw] space-y-[2cqw] border-t-2 border-dashed border-navy/30 pt-[3cqw] [font-size:max(12px,2.9cqw)]">
        <div className="flex items-center justify-between gap-4">
          <dt className="text-navy/70">Amount</dt>
          <dd className="font-heading font-extrabold tabular-nums [font-size:max(16px,4.2cqw)]">
            Rs. 45,000
          </dd>
        </div>

        <div className="flex items-center justify-between gap-4">
          <dt className="text-navy/70">Charges</dt>
          <dd className="font-semibold">{chargesText}</dd>
        </div>

        <div className="flex items-center justify-between gap-4 pt-[0.5cqw]">
          <dt className="text-navy/70">Status</dt>
          <dd>
            <span className="animate-stamp inline-flex items-center gap-[1cqw] rounded-[1.6cqw] border-2 border-success bg-white px-[2.4cqw] py-[0.6cqw] font-heading font-extrabold text-success [font-size:max(19px,4.2cqw)]">
              <Check className="h-[1.1em] w-[1.1em]" aria-hidden="true" />
              Paid
            </span>
          </dd>
        </div>
      </dl>
    </div>
  );
}