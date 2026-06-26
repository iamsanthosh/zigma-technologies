import Link from "next/link";
import {
  CtaBanner,
  FadeIn,
  PrimaryButton,
  SectionBadge,
  ServiceGrid,
  StatsGrid,
  TestimonialCarousel,
} from "@/components/sections/ContentSections";
import {
  contentOr,
  getContentMap,
  getPublishedServices,
  getPublishedTestimonials,
  getStats,
} from "@/lib/content";

export default async function HomePage() {
  const [content, services, testimonials, stats] = await Promise.all([
    getContentMap(),
    getPublishedServices(),
    getPublishedTestimonials(),
    getStats(),
  ]);

  const priorityLabels: Record<string, string> = {
    "very-high": contentOr(content, "services.priority.veryHigh"),
    high: contentOr(content, "services.priority.high"),
    good: contentOr(content, "services.priority.good"),
    average: contentOr(content, "services.priority.average"),
  };

  const whyPoints = [
    { title: contentOr(content, "home.why.point1.title"), body: contentOr(content, "home.why.point1.body") },
    { title: contentOr(content, "home.why.point2.title"), body: contentOr(content, "home.why.point2.body") },
    { title: contentOr(content, "home.why.point3.title"), body: contentOr(content, "home.why.point3.body") },
  ];

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(251,191,36,0.18),transparent_55%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(59,130,246,0.12),transparent_50%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-28">
          <FadeIn>
            <SectionBadge>{contentOr(content, "home.hero.badge")}</SectionBadge>
            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              {contentOr(content, "home.hero.title")}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
              {contentOr(content, "home.hero.subtitle")}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <PrimaryButton href="/services">{contentOr(content, "home.hero.primaryCta")}</PrimaryButton>
              <PrimaryButton href="/contact" variant="secondary">
                {contentOr(content, "home.hero.secondaryCta")}
              </PrimaryButton>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-amber-400/20 to-blue-500/10 blur-2xl" />
              <div className="relative grid grid-cols-2 gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur">
                {services.slice(0, 4).map((service) => (
                  <div key={service.slug} className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                      {priorityLabels[service.priority]}
                    </p>
                    <p className="mt-2 text-sm font-medium text-white">{service.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="border-y border-white/10 bg-slate-900/40 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">{contentOr(content, "home.stats.title")}</h2>
              <p className="mt-3 text-slate-400">{contentOr(content, "home.stats.subtitle")}</p>
            </div>
          </FadeIn>
          <StatsGrid stats={stats} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mb-12 max-w-2xl">
            <SectionBadge>{contentOr(content, "home.services.badge")}</SectionBadge>
            <h2 className="mt-4 text-3xl font-bold text-white">{contentOr(content, "home.services.title")}</h2>
            <p className="mt-4 text-slate-400">{contentOr(content, "home.services.subtitle")}</p>
          </div>
        </FadeIn>
        <ServiceGrid
          services={services.slice(0, 6)}
          priorityLabels={priorityLabels}
          enquireLabel={contentOr(content, "global.cta.enquire")}
          compact
        />
        <div className="mt-10 text-center">
          <Link href="/services" className="text-sm font-semibold text-amber-300 hover:text-amber-200">
            {contentOr(content, "home.services.viewAll")} →
          </Link>
        </div>
      </section>

      <section className="border-y border-white/10 bg-slate-900/30 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <div className="mb-12 max-w-2xl">
              <SectionBadge>{contentOr(content, "home.why.badge")}</SectionBadge>
              <h2 className="mt-4 text-3xl font-bold text-white">{contentOr(content, "home.why.title")}</h2>
              <p className="mt-4 text-slate-400">{contentOr(content, "home.why.subtitle")}</p>
            </div>
          </FadeIn>
          <div className="grid gap-6 md:grid-cols-3">
            {whyPoints.map((point, index) => (
              <FadeIn key={point.title} delay={index * 0.1}>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-amber-400/15 text-amber-300">
                    {index + 1}
                  </div>
                  <h3 className="text-lg font-semibold text-white">{point.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{point.body}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mb-12 text-center">
            <SectionBadge>{contentOr(content, "home.testimonials.badge")}</SectionBadge>
            <h2 className="mt-4 text-3xl font-bold text-white">{contentOr(content, "home.testimonials.title")}</h2>
          </div>
        </FadeIn>
        <TestimonialCarousel testimonials={testimonials} />
      </section>

      <section className="pb-20">
        <CtaBanner
          title={contentOr(content, "home.cta.title")}
          subtitle={contentOr(content, "home.cta.subtitle")}
          buttonText={contentOr(content, "home.cta.button")}
        />
      </section>
    </>
  );
}
