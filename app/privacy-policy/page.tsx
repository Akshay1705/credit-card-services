import type { Metadata } from "next";
import { business, contact } from "@/data";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `How ${business.name} handles the details you share with us.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader title="Privacy policy" />

      <section className="bg-soft">
        <div className="mx-auto max-w-3xl space-y-8 px-4 py-14 leading-relaxed text-navy/80">
          <div>
            <h2 className="text-2xl text-navy">What this website collects</h2>
            <p className="mt-3">
              This website does not store the details you type into the enquiry form. When you
              press Send on WhatsApp, your name, mobile number, selected service, amount and
              message open inside WhatsApp. They reach us only when you send that message.
            </p>
          </div>

          <div>
            <h2 className="text-2xl text-navy">How we use your details</h2>
            <p className="mt-3">
              We use your details only to reply to your enquiry and to provide the service you
              ask for. We do not sell your details. We share them with others only as needed to
              complete your payment through our authorized partners, or where the law requires it.
            </p>
          </div>

          <div>
            <h2 className="text-2xl text-navy">Your card details</h2>
            <p className="mt-3">
              Never send your full card number, CVV, PIN or OTP on this website or in an
              enquiry message. We will tell you the safe way to complete your payment.
            </p>
          </div>

          <div>
            <h2 className="text-2xl text-navy">Deleting your details</h2>
            <p className="mt-3">
              To ask us to delete the details you shared on WhatsApp, message us or call{" "}
              <a href={`tel:${contact.phone}`} className="font-semibold text-brand underline">
                {contact.phone}
              </a>
              .
            </p>
          </div>

          <p className="border-t border-navy/15 pt-6 text-sm">{business.disclaimer}</p>
        </div>
      </section>
    </>
  );
}