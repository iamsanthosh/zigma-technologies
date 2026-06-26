"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type FooterProps = {
  content: Record<string, string>;
  services: { slug: string; title: string }[];
};

export function SiteFooter({ content, services }: FooterProps) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  const year = new Date().getFullYear();
  const copyright = content["footer.copyright"]?.replace("{year}", String(year));

  return (
    <footer className="border-t border-white/10 bg-slate-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-1">
          <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 font-bold text-slate-950">
            Z
          </div>
          <p className="text-sm leading-relaxed text-slate-400">{content["footer.description"]}</p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-amber-300">
            {content["footer.quickLinks.title"]}
          </h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><Link href="/" className="hover:text-white">{content["nav.home"]}</Link></li>
            <li><Link href="/services" className="hover:text-white">{content["nav.services"]}</Link></li>
            <li><Link href="/about" className="hover:text-white">{content["nav.about"]}</Link></li>
            <li><Link href="/projects" className="hover:text-white">{content["nav.projects"]}</Link></li>
            <li><Link href="/contact" className="hover:text-white">{content["nav.contact"]}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-amber-300">
            {content["footer.services.title"]}
          </h3>
          <ul className="space-y-2 text-sm text-slate-400">
            {services.slice(0, 5).map((service) => (
              <li key={service.slug}>
                <Link href={`/services#${service.slug}`} className="hover:text-white">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-amber-300">
            {content["footer.contact.title"]}
          </h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>{content["contact.person.name"]}</li>
            <li>{content["contact.email.value"]}</li>
            <li className="leading-relaxed">{content["contact.address.value"]}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-xs text-slate-500">
        {copyright}
      </div>
    </footer>
  );
}
