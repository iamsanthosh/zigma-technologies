import { prisma } from "./prisma";

export async function getContentValue(key: string) {
  const entry = await prisma.contentEntry.findUnique({ where: { key } });
  return entry?.value ?? "";
}

export async function getContentMap(page?: string) {
  const entries = await prisma.contentEntry.findMany({
    where: page ? { page } : undefined,
    orderBy: [{ page: "asc" }, { section: "asc" }, { key: "asc" }],
  });

  return Object.fromEntries(entries.map((entry) => [entry.key, entry.value]));
}

export async function getAllContent() {
  return prisma.contentEntry.findMany({
    orderBy: [{ page: "asc" }, { section: "asc" }, { key: "asc" }],
  });
}

export async function getPublishedServices() {
  return prisma.serviceItem.findMany({
    where: { published: true },
    orderBy: { sortOrder: "asc" },
  });
}

export async function getServiceBySlug(slug: string) {
  return prisma.serviceItem.findFirst({
    where: { slug, published: true },
  });
}

export async function getPublishedProjects() {
  return prisma.projectItem.findMany({
    where: { published: true },
    orderBy: { sortOrder: "asc" },
  });
}

export async function getPublishedTestimonials() {
  return prisma.testimonialItem.findMany({
    where: { published: true },
    orderBy: { sortOrder: "asc" },
  });
}

export async function getStats() {
  return prisma.statItem.findMany({ orderBy: { sortOrder: "asc" } });
}

export function contentOr(map: Record<string, string>, key: string) {
  return map[key] ?? "";
}

export function parseFeatures(raw: string) {
  try {
    const parsed = JSON.parse(raw) as string[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
