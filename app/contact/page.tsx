import { Suspense } from "react";
import type { Metadata } from "next";
import { Clock, MapPin, Phone } from "lucide-react";
import { business, contact } from "@/data";
import PageHeader from "@/components/PageHeader";
import ContactFormWithService from "@/components/ContactFormWithService";
import FormSkeleton from "@/components/FormSkeleton";
import ContactArt from "@/components/illustrations/ContactArt";

export const metadata: Metadata = {
  title: "Contact",
  description: `Call or WhatsApp ${business.name} in ${business.area}. Open ${business.hours}.`,
  alternates: { canonical: "/contact" },
};

type Props = {
  searchParams: Promise<{ service?: string | string[] }>;
};

export default function ContactPage({ searchParams }: Props) {
  return (
    <>
      <PageHeader
        title="Contact us"
        intro="Visit the shop, call us, or send your details on WhatsApp. We reply with the exact charges."
      />

      <section className="bg-soft">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-14 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <ul className="space-y-5">
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm text-navy/60">Call us</p>
                  <a
                    href={`tel:${contact.phone}`}
                    className="text-lg font-semibold tabular-nums"
                  >
                    {contact.phone}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm text-navy/60">Visit us</p>
                  <p className="text-lg font-semibold leading-snug">
                    {business.address}
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm text-navy/60">Opening hours</p>
                  <p className="text-lg font-semibold">{business.hours}</p>
                </div>
              </li>
            </ul>

            {business.mapUrl ? (
              <iframe
                title={`Map showing ${business.name}`}
                src={business.mapUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="mt-8 h-72 w-full rounded-card border-4 border-accent"
              />
            ) : (
              <ContactArt className="mt-8 h-auto w-full max-w-sm" />
            )}
          </div>

          <Suspense fallback={<FormSkeleton />}>
            <ContactFormWithService searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
