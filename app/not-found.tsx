import Link from "next/link";
import type { Metadata } from "next";
import { generalEnquiryLink } from "@/lib/whatsapp";
import CtaButton from "@/components/CtaButton";
import NotFoundArt from "@/components/illustrations/NotFoundArt";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section
      data-hide-footer
      className="on-dark relative h-[calc(100svh_-_var(--nav-h))] overflow-y-auto overflow-x-hidden bg-navy text-white"
    >
      <div className="mx-auto grid h-full max-w-6xl items-center gap-4 px-4 pb-20 sm:pb-6 md:grid-cols-2 md:gap-10">
        <div className="text-center md:text-left">
          <p
            className="font-heading font-extrabold leading-none tabular-nums text-accent [font-size:clamp(4rem,16vh,9rem)]"
            aria-hidden="true"
          >
            404
          </p>
          <h1 className="mt-3 text-3xl leading-tight sm:text-4xl">We can&rsquo;t find that page</h1>
          <p className="mx-auto mt-3 max-w-md text-lg leading-relaxed text-white/80 md:mx-0">
            The link may be old or mistyped. Go back home, or message us and we will help.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
            <CtaButton href="/">Back to home</CtaButton>
            <CtaButton href={generalEnquiryLink()} external variant="outline">
              Chat on WhatsApp
            </CtaButton>
          </div>

          <p className="mt-5 text-sm text-white/70">
            Looking for something else?{" "}
            <Link href="/services" className="font-semibold text-accent underline">
              Services
            </Link>{" "}
            or{" "}
            <Link href="/contact" className="font-semibold text-accent underline">
              Contact
            </Link>
            .
          </p>
        </div>

        <NotFoundArt className="mx-auto h-auto max-h-[30svh] w-full max-w-[34rem] md:max-h-[70svh]" />
      </div>
    </section>
  );
}