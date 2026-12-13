import Link from "next/link";
import { Phone } from "lucide-react";
import { business, contact, navLinks } from "@/data";
import NavLink from "./NavLink";

export default function Navbar() {
  return (
    <header className="on-dark sticky top-0 z-40 bg-navy text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="font-heading text-lg font-extrabold leading-tight sm:text-xl">
          {business.name}
        </Link>

        <nav aria-label="Main" className="hidden gap-7 text-sm font-medium sm:flex">
          {navLinks.map((l) => (
            <NavLink key={l.href} href={l.href}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <a
          href={`tel:${contact.phone}`}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-navy"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call
        </a>
      </div>

      <nav
        aria-label="Main mobile"
        className="flex justify-center gap-8 border-t border-white/10 text-sm font-medium sm:hidden"
      >
        {navLinks.map((l) => (
          <NavLink key={l.href} href={l.href}>
            {l.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}