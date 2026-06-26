"use client";

import { useEffect, useState } from "react";
import { AdminNav } from "@/components/admin/AdminNav";

type Testimonial = {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  sortOrder: number;
};

export default function AdminTestimonialsPage() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/testimonials").then((r) => r.json()).then(setItems);
  }, []);

  function update(id: string, field: keyof Testimonial, value: string | number) {
    setItems((prev) => prev.map((t) => (t.id === id ? { ...t, [field]: value } : t)));
  }

  async function save(item: Testimonial) {
    const response = await fetch("/api/testimonials", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item),
    });
    setMessage(response.ok ? "Saved testimonial" : "Save failed");
  }

  return (
    <div className="flex min-h-[70vh] flex-col lg:flex-row">
      <AdminNav />
      <div className="flex-1 p-6 lg:p-10">
        <h1 className="text-2xl font-bold text-white">Testimonials</h1>
        {message && <p className="mt-2 text-sm text-emerald-300">{message}</p>}

        <div className="mt-6 space-y-6">
          {items.map((item) => (
            <div key={item.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="grid gap-3 md:grid-cols-3">
                <input value={item.name} onChange={(e) => update(item.id, "name", e.target.value)} className="rounded-lg border border-white/10 bg-slate-900/50 px-3 py-2 text-sm text-white" placeholder="Name" />
                <input value={item.role} onChange={(e) => update(item.id, "role", e.target.value)} className="rounded-lg border border-white/10 bg-slate-900/50 px-3 py-2 text-sm text-white" placeholder="Role" />
                <input value={item.company} onChange={(e) => update(item.id, "company", e.target.value)} className="rounded-lg border border-white/10 bg-slate-900/50 px-3 py-2 text-sm text-white" placeholder="Company" />
              </div>
              <textarea value={item.quote} onChange={(e) => update(item.id, "quote", e.target.value)} rows={3} className="mt-3 w-full rounded-lg border border-white/10 bg-slate-900/50 px-3 py-2 text-sm text-white" />
              <button type="button" onClick={() => save(item)} className="mt-3 rounded-lg bg-amber-400/20 px-4 py-2 text-xs font-semibold text-amber-300">Save</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
