import type { Metadata } from "next";
import { FadeIn } from "@/components/ui/primitives";
import { PageHero } from "@/components/ui/primitives";
import { contentOr, getContentMap } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getContentMap();
  return {
    title: contentOr(content, "seo.about.title"),
    description: contentOr(content, "seo.about.description"),
  };
}

export default async function AboutPage() {
  const content = await getContentMap();

  const facts = [
    { label: contentOr(content, "about.facts.establishedLabel"), value: contentOr(content, "about.facts.established") },
    { label: contentOr(content, "about.facts.employeesLabel"), value: contentOr(content, "about.facts.employees") },
    { label: contentOr(content, "about.facts.coverageLabel"), value: contentOr(content, "about.facts.coverage") },
    { label: contentOr(content, "about.facts.natureLabel"), value: contentOr(content, "about.facts.nature") },
  ];

  const cards = [
    { title: contentOr(content, "about.mission.title"), body: contentOr(content, "about.mission.body") },
    { title: contentOr(content, "about.vision.title"), body: contentOr(content, "about.vision.body") },
  ];

  return (
    <>
      <PageHero
        badge={contentOr(content, "about.hero.badge")}
        title={contentOr(content, "about.hero.title")}
        subtitle={contentOr(content, "about.hero.subtitle")}
      />

      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <FadeIn>
            <h2 className="text-2xl font-bold text-white">{contentOr(content, "about.story.title")}</h2>
            <div className="mt-6 space-y-4 text-slate-400 leading-relaxed whitespace-pre-line">
              {contentOr(content, "about.story.body")}
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="grid grid-cols-2 gap-4">
              {facts.map((fact) => (
                <div key={fact.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">{fact.label}</p>
                  <p className="mt-2 text-lg font-semibold text-white">{fact.value}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {cards.map((card, index) => (
            <FadeIn key={card.title} delay={index * 0.1}>
              <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-8">
                <h3 className="text-xl font-semibold text-white">{card.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-400">{card.body}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </>
  );
}
