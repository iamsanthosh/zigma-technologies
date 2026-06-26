import type { Metadata } from "next";
import { FadeIn } from "@/components/ui/primitives";
import { PageHero } from "@/components/ui/primitives";
import { contentOr, getContentMap, getPublishedProjects } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getContentMap();
  return {
    title: contentOr(content, "seo.projects.title"),
    description: contentOr(content, "seo.projects.description"),
  };
}

export default async function ProjectsPage() {
  const [content, projects] = await Promise.all([getContentMap(), getPublishedProjects()]);

  return (
    <>
      <PageHero
        badge={contentOr(content, "projects.hero.badge")}
        title={contentOr(content, "projects.hero.title")}
        subtitle={contentOr(content, "projects.hero.subtitle")}
      />

      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <FadeIn key={project.slug} delay={index * 0.08}>
              <article className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-8">
                <span className="inline-flex w-fit rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">
                  {project.category}
                </span>
                <h2 className="mt-4 text-xl font-semibold text-white">{project.title}</h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{project.description}</p>
                {project.client && (
                  <p className="mt-4 text-xs text-slate-500">
                    Client: <span className="text-slate-300">{project.client}</span>
                  </p>
                )}
                {project.outcome && (
                  <p className="mt-2 text-sm font-medium text-emerald-300">{project.outcome}</p>
                )}
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </>
  );
}
