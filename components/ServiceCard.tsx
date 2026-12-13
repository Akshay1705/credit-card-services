import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/data";
import ServiceIcon from "./ServiceIcon";

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/contact?service=${service.id}`}
      className="group flex h-full flex-col rounded-card bg-accent p-6 text-navy transition hover:-translate-y-1"
    >
      <ServiceIcon name={service.icon} />

      <h3 className="mt-5 text-xl leading-snug">{service.title}</h3>
      <p className="mt-2 flex-1 text-[15px] leading-relaxed text-navy/80">{service.desc}</p>

      <span className="mt-5 flex items-center justify-between text-sm font-semibold">
        Enquire now
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-accent">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}