"use client";

import { useEffect, useState } from "react";
import { AdminNav } from "@/components/admin/AdminNav";

type Service = {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  description: string;
  priority: string;
  icon: string;
  features: string;
  sortOrder: number;
  published: boolean;
};

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/services").then((r) => r.json()).then(setServices);
  }, []);

  function update(id: string, field: keyof Service, value: string | number | boolean) {
    setServices((prev) => prev.map((s) => (s.id === id ? { ...s, [field]: value } : s)));
  }

  async function save(service: Service) {
    const response = await fetch("/api/services", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(service),
    });
    setMessage(response.ok ? `Saved ${service.title}` : "Save failed");
  }

  return (
    <div className="flex min-h-[70vh] flex-col lg:flex-row">
      <AdminNav />
      <div className="flex-1 p-6 lg:p-10">
        <h1 className="text-2xl font-bold text-white">Services</h1>
        {message && <p className="mt-2 text-sm text-emerald-300">{message}</p>}

        <div className="mt-6 space-y-6">
          {services.map((service) => (
            <div key={service.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="grid gap-3 md:grid-cols-2">
                <input value={service.title} onChange={(e) => update(service.id, "title", e.target.value)} className="rounded-lg border border-white/10 bg-slate-900/50 px-3 py-2 text-sm text-white" placeholder="Title" />
                <input value={service.slug} onChange={(e) => update(service.id, "slug", e.target.value)} className="rounded-lg border border-white/10 bg-slate-900/50 px-3 py-2 text-sm text-white" placeholder="Slug" />
                <select value={service.priority} onChange={(e) => update(service.id, "priority", e.target.value)} className="rounded-lg border border-white/10 bg-slate-900/50 px-3 py-2 text-sm text-white">
                  <option value="very-high">Very High</option>
                  <option value="high">High</option>
                  <option value="good">Good</option>
                  <option value="average">Average</option>
                </select>
                <input value={service.icon} onChange={(e) => update(service.id, "icon", e.target.value)} className="rounded-lg border border-white/10 bg-slate-900/50 px-3 py-2 text-sm text-white" placeholder="Icon key" />
              </div>
              <input value={service.shortDesc} onChange={(e) => update(service.id, "shortDesc", e.target.value)} className="mt-3 w-full rounded-lg border border-white/10 bg-slate-900/50 px-3 py-2 text-sm text-white" placeholder="Short description" />
              <textarea value={service.description} onChange={(e) => update(service.id, "description", e.target.value)} rows={3} className="mt-3 w-full rounded-lg border border-white/10 bg-slate-900/50 px-3 py-2 text-sm text-white" placeholder="Full description" />
              <textarea value={service.features} onChange={(e) => update(service.id, "features", e.target.value)} rows={2} className="mt-3 w-full rounded-lg border border-white/10 bg-slate-900/50 px-3 py-2 text-sm text-white" placeholder='Features JSON ["item1","item2"]' />
              <button type="button" onClick={() => save(service)} className="mt-3 rounded-lg bg-amber-400/20 px-4 py-2 text-xs font-semibold text-amber-300">Save</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
