import { business, charges, services } from "@/data";
import { generalEnquiryLink } from "@/lib/whatsapp";
import CtaButton from "@/components/CtaButton";
import ServiceCard from "@/components/ServiceCard";
import ProcessTimeline from "@/components/ProcessTimeline";
import WhyUs from "@/components/WhyUs";
import Faq from "@/components/Faq";
import LeadForm from "@/components/LeadForm";
import SafePayments from "@/components/SafePayments";
import HeroArt from "@/components/illustrations/HeroArt";
import FormArt from "@/components/illustrations/FormArt";
import FaqArt from "@/components/illustrations/FaqArt";
import ServicesArt from "@/components/illustrations/ServicesArt";
import ProcessScene from "@/components/illustrations/ProcessScene";
import { CurveConnector, DotGrid } from "@/components/illustrations/Backgrounds";

export default function Home() {
  return (
    <>
      {/* Hero: one screen on tablets and desktops */}
      <section className="on-dark relative overflow-hidden bg-navy text-white md:h-[calc(100svh-var(--nav-h))] md:min-h-120">
        <DotGrid className="pointer-events-none absolute right-0 top-0 h-48 w-72 text-white/10" />
        {/* <CurveConnector className="pointer-events-none absolute -bottom-px left-0 hidden h-40 w-40 text-white/15 sm:block" /> */}

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:py-16 md:h-full md:grid-cols-[1.05fr_1fr] md:gap-8 md:py-4">
          <div>
            <h1 className="text-4xl leading-[1.05] sm:text-6xl md:text-[clamp(2.25rem,min(4.4vw,7.6vh),4.5rem)]">
              Credit card payments, with charges told upfront.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80 md:mt-[2vh] md:text-[clamp(1rem,2.3vh,1.25rem)]">
              {business.description} Serving {business.area}.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 md:mt-[3vh]">
              <CtaButton href={generalEnquiryLink()} external>
                Chat on WhatsApp
              </CtaButton>
              <CtaButton href="#services" variant="outline">
                See services
              </CtaButton>
            </div>

            {charges.showRate && (
              <p className="mt-6 text-white/80 md:mt-[2.4vh]">
                Charges from just{" "}
                <strong className="font-heading text-2xl font-extrabold tabular-nums text-accent">
                  {charges.rate}
                </strong>
                . {charges.rateNote}.
              </p>
            )}

            <ul className="mt-6 flex flex-wrap gap-2 md:mt-[2.6vh]" aria-label="Cards accepted">
              {charges.acceptedCards.map((c) => (
                <li key={c} className="rounded-full border border-white/25 px-3 py-1 text-xs">
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <HeroArt />
        </div>
      </section>

      {/* Services */}
      <section
        id="services"
        className="on-dark scroll-mt-32 border-t border-white/10 bg-navy text-white"
      >
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="flex items-end justify-between gap-8">
            <div>
              <h2 className="text-3xl sm:text-4xl">What we do</h2>
              <p className="mt-2 max-w-xl text-white/70">
                Pick a service and send your details on WhatsApp.
              </p>
            </div>
            <ServicesArt className="hidden h-36 w-auto shrink-0 lg:block" />
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <ServiceCard key={s.id} service={s} />
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-soft">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl">How it works</h2>
            <p className="mt-2 max-w-md text-navy/70">
              Four simple steps, and you see the charges before you pay.
            </p>
            <ProcessScene className="mt-8 hidden h-auto w-full max-w-lg lg:block" />
          </div>
          <ProcessTimeline />
        </div>
      </section>

      {/* Why us + FAQ */}
      <section className="bg-surface">
        <div className="mx-auto max-w-6xl space-y-16 px-4 py-16">
          <div>
            <h2 className="mb-8 text-3xl sm:text-4xl">Why people choose us</h2>
            <WhyUs />
          </div>

          <div className="mx-auto max-w-3xl">
            <div className="mb-8 flex items-center justify-between gap-6">
              <h2 className="text-3xl sm:text-4xl">Common questions</h2>
              <FaqArt className="hidden h-28 w-auto shrink-0 sm:block" />
            </div>
            <Faq />
          </div>
        </div>
      </section>

      {/* Safe payments */}
      <SafePayments />

      {/* Enquiry */}
      <section id="enquire" className="on-dark scroll-mt-32 bg-brand text-white">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-16 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 className="text-3xl sm:text-4xl">Send your enquiry</h2>
            <p className="mt-3 max-w-md text-lg leading-relaxed text-white/85">
              Fill in your details and WhatsApp opens with the message ready. We reply with the
              exact charges before you pay anything.
            </p>
            <FormArt className="mt-8 hidden h-auto w-full max-w-sm lg:block" />
          </div>
          <LeadForm />
        </div>
      </section>
    </>
  );
}