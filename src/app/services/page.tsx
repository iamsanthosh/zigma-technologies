import type { Metadata } from "next";
import { CtaBanner, ServiceGrid } from "@/components/sections/ContentSections";
import { PageHero } from "@/components/ui/primitives";
import { contentOr, getContentMap, getPublishedServices } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getContentMap();
  return {
    title: contentOr(content, "seo.services.title"),
    description: contentOr(content, "seo.services.description"),
  };
}

export default async function ServicesPage() {
  const [content, services] = await Promise.all([getContentMap(), getPublishedServices()]);

  const priorityLabels: Record<string, string> = {
    "very-high": contentOr(content, "services.priority.veryHigh"),
    high: contentOr(content, "services.priority.high"),
    good: contentOr(content, "services.priority.good"),
    average: contentOr(content, "services.priority.average"),
  };

  const grouped = {
    "very-high": services.filter((s) => s.priority === "very-high"),
    high: services.filter((s) => s.priority === "high"),
    good: services.filter((s) => s.priority === "good"),
    average: services.filter((s) => s.priority === "average"),
  };

  return (
    <>
      <PageHero
        badge={contentOr(content, "services.hero.badge")}
        title={contentOr(content, "services.hero.title")}
        subtitle={contentOr(content, "services.hero.subtitle")}
      />

      <div className="mx-auto max-w-7xl space-y-20 px-4 py-20 sm:px-6 lg:px-8">
        {(Object.keys(grouped) as Array<keyof typeof grouped>).map((priority) => {
          const items = grouped[priority];
          if (!items.length) return null;
          return (
            <section key={priority}>
              <h2 className="mb-8 text-xl font-semibold text-amber-300">
                {priorityLabels[priority]}
              </h2>
              <ServiceGrid
                services={items}
                priorityLabels={priorityLabels}
                enquireLabel={contentOr(content, "global.cta.enquire")}
              />
            </section>
          );
        })}
      </div>

      <section className="pb-20">
        <CtaBanner
          title={contentOr(content, "services.cta.title")}
          subtitle={contentOr(content, "services.cta.subtitle")}
          buttonText={contentOr(content, "services.cta.button")}
        />
      </section>
    </>
  );
}
