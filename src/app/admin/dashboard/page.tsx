import { redirect } from "next/navigation";
import { AdminNav } from "@/components/admin/AdminNav";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function AdminDashboardPage() {
  const session = await getSession();
  if (!session) redirect("/admin");

  const [contentCount, serviceCount, projectCount, testimonialCount] = await Promise.all([
    prisma.contentEntry.count(),
    prisma.serviceItem.count(),
    prisma.projectItem.count(),
    prisma.testimonialItem.count(),
  ]);

  const stats = [
    { label: "Content entries", value: contentCount },
    { label: "Services", value: serviceCount },
    { label: "Projects", value: projectCount },
    { label: "Testimonials", value: testimonialCount },
  ];

  return (
    <div className="flex min-h-[70vh] flex-col lg:flex-row">
      <AdminNav />
      <div className="flex-1 p-6 lg:p-10">
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="mt-2 text-slate-400">Welcome, {session.email}</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <p className="text-3xl font-bold text-amber-300">{stat.value}</p>
              <p className="mt-2 text-sm text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-amber-400/20 bg-amber-400/5 p-6">
          <h2 className="font-semibold text-white">Configurable CMS</h2>
          <p className="mt-2 text-sm text-slate-400">
            Every user-facing label and text on the public site is stored in the database and editable from the admin panels. No copy is hardcoded in page components.
          </p>
        </div>
      </div>
    </div>
  );
}
