"use client";

import { useEffect, useId, useRef, useState } from "react";
import { MessageCircle, ShieldAlert } from "lucide-react";
import { contact, services } from "@/data";
import { buildMessage, whatsappLink, type LeadData } from "@/lib/whatsapp";

type FieldName = "name" | "mobile" | "amount";
type Errors = Partial<Record<FieldName, string>>;

const inputClass =
  "w-full min-h-12 rounded-xl border border-navy/20 bg-white px-4 text-base text-navy placeholder:text-navy/40 focus:border-brand";

function validate(data: LeadData): Errors {
  const errors: Errors = {};
  if (data.name.trim().length < 2) errors.name = "Enter your name.";
  if (!/^[6-9]\d{9}$/.test(data.mobile)) errors.mobile = "Enter a valid 10-digit mobile number.";
  if (data.amount && Number(data.amount) <= 0) errors.amount = "Enter an amount greater than 0.";
  return errors;
}

export default function LeadForm({ defaultService }: { defaultService?: string }) {
  const uid = useId();
  const initialService =
    services.find((s) => s.id === defaultService)?.title ?? services[0].title;

  const [data, setData] = useState<LeadData>({
    name: "",
    mobile: "",
    service: initialService,
    amount: "",
    note: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [sentLink, setSentLink] = useState("");
  const [sending, setSending] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const id = (field: string) => `${uid}-${field}`;

  function update<K extends keyof LeadData>(key: K, value: LeadData[K]) {
    setData((d) => ({ ...d, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;

    const found = validate(data);
    setErrors(found);

    const firstInvalid = (Object.keys(found) as FieldName[])[0];
    if (firstInvalid) {
      document.getElementById(id(firstInvalid))?.focus();
      return;
    }

    const url = whatsappLink(buildMessage(data));
    setSentLink(url);
    setSending(true);
    window.open(url, "_blank", "noopener,noreferrer");
    timer.current = window.setTimeout(() => setSending(false), 2500);
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-panel bg-surface p-6 text-navy shadow-xl sm:p-8"
    >
      <div>
        <label htmlFor={id("name")} className="mb-1.5 block text-sm font-semibold">
          Your name
        </label>
        <input
          id={id("name")}
          className={inputClass}
          value={data.name}
          onChange={(e) => update("name", e.target.value)}
          autoComplete="name"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? id("name-error") : undefined}
        />
        {errors.name && (
          <p id={id("name-error")} className="mt-1.5 text-sm font-medium text-red-700">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={id("mobile")} className="mb-1.5 block text-sm font-semibold">
          Mobile number
        </label>
        <input
          id={id("mobile")}
          className={`${inputClass} tabular-nums`}
          value={data.mobile}
          onChange={(e) => update("mobile", e.target.value.replace(/\D/g, "").slice(0, 10))}
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder="10-digit number"
          aria-invalid={!!errors.mobile}
          aria-describedby={errors.mobile ? id("mobile-error") : undefined}
        />
        {errors.mobile && (
          <p id={id("mobile-error")} className="mt-1.5 text-sm font-medium text-red-700">
            {errors.mobile}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={id("service")} className="mb-1.5 block text-sm font-semibold">
          Service needed
        </label>
        <select
          id={id("service")}
          className={inputClass}
          value={data.service}
          onChange={(e) => update("service", e.target.value)}
        >
          {services.map((s) => (
            <option key={s.id} value={s.title}>
              {s.title}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor={id("amount")} className="mb-1.5 block text-sm font-semibold">
          Amount in Rs. <span className="font-normal text-navy/60">(optional)</span>
        </label>
        <input
          id={id("amount")}
          className={`${inputClass} tabular-nums`}
          value={data.amount}
          onChange={(e) => update("amount", e.target.value.replace(/\D/g, "").slice(0, 8))}
          inputMode="numeric"
          aria-invalid={!!errors.amount}
          aria-describedby={errors.amount ? id("amount-error") : undefined}
        />
        {errors.amount && (
          <p id={id("amount-error")} className="mt-1.5 text-sm font-medium text-red-700">
            {errors.amount}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={id("note")} className="mb-1.5 block text-sm font-semibold">
          Message <span className="font-normal text-navy/60">(optional)</span>
        </label>
        <textarea
          id={id("note")}
          rows={2}
          className={`${inputClass} py-3`}
          value={data.note}
          onChange={(e) => update("note", e.target.value.slice(0, 200))}
        />
      </div>

      <p className="flex items-start gap-2.5 rounded-xl bg-soft p-3.5 text-sm leading-snug text-navy/80">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
        Never enter your CVV, PIN or OTP in this form. We will tell you the safe way to pay.
      </p>

      <button
        type="submit"
        disabled={!contact.whatsapp}
        aria-busy={sending}
        aria-live="polite"
        className={`flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-6 text-base font-semibold text-navy transition active:scale-[0.98] disabled:opacity-50 ${
          sending ? "opacity-80" : ""
        }`}
      >
        {sending ? (
          <>
            <span
              className="h-5 w-5 animate-spin rounded-full border-2 border-navy/30 border-t-navy"
              aria-hidden="true"
            />
            Opening WhatsApp…
          </>
        ) : (
          <>
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Send on WhatsApp
          </>
        )}
      </button>

      {!contact.whatsapp && (
        <p role="alert" className="text-sm font-medium text-red-700">
          WhatsApp number is missing. Add NEXT_PUBLIC_WHATSAPP_NUMBER to .env.local and restart.
        </p>
      )}

      {sentLink ? (
        <p className="text-center text-sm text-navy/70" role="status">
          WhatsApp should open now.{" "}
          <a
            href={sentLink}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-brand underline"
          >
            Tap here if it did not
          </a>
          .
        </p>
      ) : (
        <p className="text-center text-xs text-navy/60">
          This opens WhatsApp with your details filled in. Nothing is stored on this website.
        </p>
      )}
    </form>
  );
}