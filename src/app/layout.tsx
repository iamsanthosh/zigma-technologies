import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getContentMap, getPublishedServices } from "@/lib/content";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export async function generateMetadata(): Promise<Metadata> {
  const content = await getContentMap();
  return {
    title: content["seo.home.title"] || "Zigma Technologies",
    description: content["seo.home.description"] || "",
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [content, services] = await Promise.all([
    getContentMap(),
    getPublishedServices(),
  ]);

  return (
    <html lang="en" className={`${jakarta.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-slate-950 font-[family-name:var(--font-jakarta)] text-slate-100 antialiased">
        <SiteHeader content={content} />
        <main className="flex-1">{children}</main>
        <SiteFooter
          content={content}
          services={services.map((s) => ({ slug: s.slug, title: s.title }))}
        />
      </body>
    </html>
  );
}
