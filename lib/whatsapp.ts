import { business, contact } from "@/data";

export type LeadData = {
  name: string;
  mobile: string;
  service: string;
  amount: string;
  note: string;
};

// Builds the short WhatsApp message from the form fields (used in Phase 2)
export function buildMessage({ name, mobile, service, amount, note }: LeadData): string {
  const lines: string[] = [
    `Hello ${business.name}, I would like to enquire.`,
    "",
    `Name: ${name.trim()}`,
    `Mobile: ${mobile.trim()}`,
    `Service: ${service}`,
  ];

  if (amount.trim()) {
    lines.push(`Amount: Rs. ${Number(amount).toLocaleString("en-IN")}`);
  }
  if (note.trim()) {
    lines.push(`Note: ${note.trim()}`);
  }

  lines.push("", "Sent from website");
  return lines.join("\n");
}

export function whatsappLink(text = ""): string {
  const base = `https://wa.me/${contact.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function generalEnquiryLink(): string {
  return whatsappLink(
    `Hello ${business.name}, I would like to know more about your services.`
  );
}