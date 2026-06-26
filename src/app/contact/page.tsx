import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { FadeIn } from "@/components/ui/primitives";
import { PageHero } from "@/components/ui/primitives";
import { contentOr, getContentMap } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getContentMap();
  return {
    title: contentOr(content, "seo.contact.title"),
    description: contentOr(content, "seo.contact.description"),
  };
}

export default async function ContactPage() {
  const content = await getContentMap();

  const infoItems = [
    { label: contentOr(content, "contact.person.label"), value: contentOr(content, "contact.person.name") },
    { label: contentOr(content, "contact.email.label"), value: contentOr(content, "contact.email.value"), href: `mailto:${contentOr(content, "contact.email.value")}` },
    { label: contentOr(content, "contact.phone.label"), value: contentOr(content, "contact.phone.value") },
    { label: contentOr(content, "contact.address.label"), value: contentOr(content, "contact.address.value") },
  ];

  return (
    <>
      <PageHero
        badge={contentOr(content, "contact.hero.badge")}
        title={contentOr(content, "contact.hero.title")}
        subtitle={contentOr(content, "contact.hero.subtitle")}
      />

      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
        <FadeIn>
          <div className="space-y-6">
            {infoItems.map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">{item.label}</p>
                {"href" in item && item.href ? (
                  <a href={item.href} className="mt-2 block text-white hover:text-amber-300">
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-2 text-white">{item.value}</p>
                )}
              </div>
            ))}
          </div>
        </FadeIn>

        <ContactForm content={content} />
      </div>
    </>
  );
}
