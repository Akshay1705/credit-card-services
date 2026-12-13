import Link from "next/link";
import { cacheLife } from "next/cache";
import { business, footerLinks } from "@/data";
import Skyline from "./illustrations/Skyline";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await getCurrentYear();
  return (
    <footer className="on-dark bg-navy pb-24 text-sm text-white/80">
      <Skyline className="block h-20 w-full sm:h-24" />
      <div className="mx-auto mt-10 grid max-w-6xl gap-8 px-4 sm:grid-cols-3">
        <div>
          <p className="font-heading text-lg font-extrabold text-white">
            {business.name}
          </p>
          <p className="mt-2">{business.tagline}</p>
        </div>

        <div>
          <p className="font-semibold text-white">Visit us</p>
          <p className="mt-2">{business.address}</p>
          <p className="mt-1">{business.hours}</p>
        </div>

        <div>
          <p className="font-semibold text-white">Links</p>
          <ul className="mt-2 space-y-1">
            {footerLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-6xl border-t border-white/10 px-4 pt-5 text-xs text-white/60">
        <p>{business.disclaimer}</p>
        <p className="mt-2">
          © {year} {business.name}
        </p>
      </div>
    </footer>
  );
}
