"use client";

import Link from "next/link";
import { FadeIn, PrimaryButton, SectionBadge } from "@/components/ui/primitives";
import { priorityStyles, ServiceIcon } from "@/lib/ui-utils";
import { parseFeatures } from "@/lib/content";

type Service = {
  slug: string;
  title: string;
  shortDesc: string;
  description: string;
  priority: string;
  icon: string;
  features: string;
};

type ServiceCardProps = {
  service: Service;
  priorityLabel: string;
  enquireLabel: string;
  compact?: boolean;
};

export function ServiceCard({ service, priorityLabel, enquireLabel, compact = false }: ServiceCardProps) {
  const features = parseFeatures(service.features);

  return (
    <FadeIn>
      <article
        id={service.slug}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-amber-400/30 hover:bg-white/[0.05]"
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5">
            <ServiceIcon icon={service.icon} />
          </div>
          <span className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${priorityStyles(service.priority)}`}>
            {priorityLabel}
          </span>
        </div>

        <h3 className="text-lg font-semibold text-white">{service.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">{service.shortDesc}</p>

        {!compact && (
          <>
            <p className="mt-4 text-sm leading-relaxed text-slate-500">{service.description}</p>
            <ul className="mt-4 space-y-2">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-slate-400">
                  <span className="mt-1 text-amber-400">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
          </>
        )}

        <Link
          href="/contact"
          className="mt-auto pt-6 text-sm font-semibold text-amber-300 transition group-hover:text-amber-200"
        >
          {enquireLabel}
        </Link>
      </article>
    </FadeIn>
  );
}

export function ServiceGrid({
  services,
  priorityLabels,
  enquireLabel,
  compact = false,
}: {
  services: Service[];
  priorityLabels: Record<string, string>;
  enquireLabel: string;
  compact?: boolean;
}) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {services.map((service) => (
        <ServiceCard
          key={service.slug}
          service={service}
          priorityLabel={priorityLabels[service.priority] ?? service.priority}
          enquireLabel={enquireLabel}
          compact={compact}
        />
      ))}
    </div>
  );
}

export function StatsGrid({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <FadeIn key={stat.label} delay={index * 0.08}>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center">
            <p className="text-3xl font-bold text-amber-300">{stat.value}</p>
            <p className="mt-2 text-sm text-slate-400">{stat.label}</p>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}

export function TestimonialCarousel({
  testimonials,
}: {
  testimonials: { name: string; role: string; company: string; quote: string }[];
}) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {testimonials.map((item, index) => (
        <FadeIn key={item.name + index} delay={index * 0.1}>
          <blockquote className="flex h-full flex-col rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-6">
            <p className="flex-1 text-sm leading-relaxed text-slate-300">&ldquo;{item.quote}&rdquo;</p>
            <footer className="mt-6 border-t border-white/10 pt-4">
              <p className="text-sm font-semibold text-white">{item.name}</p>
              <p className="text-xs text-slate-500">
                {item.role}, {item.company}
              </p>
            </footer>
          </blockquote>
        </FadeIn>
      ))}
    </div>
  );
}

export function CtaBanner({
  title,
  subtitle,
  buttonText,
  href = "/contact",
}: {
  title: string;
  subtitle: string;
  buttonText: string;
  href?: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <FadeIn>
        <div className="relative overflow-hidden rounded-3xl border border-amber-400/20 bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-amber-500/10 px-8 py-12 text-center sm:px-12">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.12),transparent_70%)]" />
          <div className="relative">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">{title}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">{subtitle}</p>
            <div className="mt-8">
              <PrimaryButton href={href}>{buttonText}</PrimaryButton>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}

export { SectionBadge, PrimaryButton, FadeIn };
