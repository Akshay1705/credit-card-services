import { MessageCircle, Phone } from "lucide-react";
import { contact } from "@/data";
import { generalEnquiryLink } from "@/lib/whatsapp";

export default function FloatingActions() {
  return (
    <>
      {/* Phones: fixed bottom bar */}
      <div className="on-dark fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 shadow-[0_-6px_20px_rgba(13,27,53,0.3)] sm:hidden">
        <a
          href={`tel:${contact.phone}`}
          className="bg-brand pb-[env(safe-area-inset-bottom)] text-white"
        >
          <span className="flex min-h-14 items-center justify-center gap-2 font-semibold">
            <Phone className="h-5 w-5" aria-hidden="true" />
            Call Now
          </span>
        </a>

        <a
          href={generalEnquiryLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-success pb-[env(safe-area-inset-bottom)] text-navy"
        >
          <span className="flex min-h-14 items-center justify-center gap-2 font-semibold">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            WhatsApp
            <span className="sr-only">(opens in a new tab)</span>
          </span>
        </a>
      </div>

      {/* Tablets and desktops: round WhatsApp button */}
      <a
        href={generalEnquiryLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp (opens in a new tab)"
        className="fixed bottom-4 right-4 z-50 hidden h-14 w-14 items-center justify-center rounded-full bg-success text-white shadow-lg sm:flex"
      >
        <MessageCircle className="h-7 w-7" aria-hidden="true" />
      </a>
    </>
  );
}