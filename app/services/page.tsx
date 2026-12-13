import type { Metadata } from "next";
import { business, services } from "@/data";
import { generalEnquiryLink } from "@/lib/whatsapp";
import CtaButton from "@/components/CtaButton";
import PageHeader from "@/components/PageHeader";
import ServiceIcon from "@/components/ServiceIcon";

export const metadata: Metadata = {
  title: "Services",
  description: `Credit card bill payment and bank transfer services in ${business.city}. See how each service works.`,
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Our services"
        intro="Charges are confirmed on WhatsApp before you pay. Pick a service to see how it works."
      />

      <section className="bg-soft">
        <div className="mx-auto max-w-4xl space-y-6 px-4 py-14">
          {services.map((s) => (
            <article
              key={s.id}
              id={s.id}
              className="scroll-mt-32 rounded-panel border border-navy/15 bg-surface p-6 sm:p-8"
            >
              <div className="flex items-center gap-4">
                <ServiceIcon name={s.icon} />
                <h2 className="text-2xl">{s.title}</h2>
              </div>

              <p className="mt-4 text-lg leading-relaxed text-navy/75">{s.desc}</p>

              <ol className="mt-6 space-y-3">
                {s.steps.map((step, i) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold tabular-nums text-navy">
                      {i + 1}
                    </span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>

              <CtaButton href={`/contact?service=${s.id}`} className="mt-7">
                Enquire about this
              </CtaButton>
            </article>
          ))}
        </div>
      </section>

      <section className="on-dark bg-brand text-white">
        <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-6 px-4 py-12 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl">Not sure which service you need?</h2>
            <p className="mt-2 text-white/85">Message us and we will point you to the right one.</p>
          </div>
          <CtaButton href={generalEnquiryLink()} external>
            Chat on WhatsApp
          </CtaButton>
        </div>
      </section>
    </>
  );
}