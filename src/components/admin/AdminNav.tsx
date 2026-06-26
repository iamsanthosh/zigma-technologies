"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const links = [
  { href: "/admin/dashboard", label: "Overview" },
  { href: "/admin/content", label: "Site Content" },
  { href: "/admin/services", label: "Services" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/testimonials", label: "Testimonials" },
  { href: "/admin/stats", label: "Stats" },
];

export function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin");
    router.refresh();
  }

  return (
    <aside className="w-full border-b border-white/10 bg-slate-900/80 lg:w-64 lg:border-b-0 lg:border-r">
      <div className="p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">Zigma Admin</p>
        <p className="mt-1 text-sm text-slate-400">Content management</p>
      </div>
      <nav className="flex flex-wrap gap-1 px-4 pb-4 lg:flex-col">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`rounded-lg px-3 py-2 text-sm font-medium ${
              pathname === link.href
                ? "bg-amber-400/15 text-amber-300"
                : "text-slate-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            {link.label}
          </Link>
        ))}
        <button
          type="button"
          onClick={logout}
          className="rounded-lg px-3 py-2 text-left text-sm font-medium text-red-300 hover:bg-red-500/10 lg:mt-4"
        >
          Logout
        </button>
        <Link href="/" className="rounded-lg px-3 py-2 text-sm text-slate-500 hover:text-white lg:mt-2">
          ← View site
        </Link>
      </nav>
    </aside>
  );
}
