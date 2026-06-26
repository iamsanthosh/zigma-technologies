"use client";

import { useEffect, useState } from "react";
import { AdminNav } from "@/components/admin/AdminNav";

type Stat = {
  id: string;
  value: string;
  label: string;
  sortOrder: number;
};

export default function AdminStatsPage() {
  const [stats, setStats] = useState<Stat[]>([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/stats").then((r) => r.json()).then(setStats);
  }, []);

  function update(id: string, field: keyof Stat, value: string | number) {
    setStats((prev) => prev.map((s) => (s.id === id ? { ...s, [field]: value } : s)));
  }

  async function save(stat: Stat) {
    const response = await fetch("/api/stats", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(stat),
    });
    setMessage(response.ok ? "Saved stat" : "Save failed");
  }

  return (
    <div className="flex min-h-[70vh] flex-col lg:flex-row">
      <AdminNav />
      <div className="flex-1 p-6 lg:p-10">
        <h1 className="text-2xl font-bold text-white">Stats</h1>
        {message && <p className="mt-2 text-sm text-emerald-300">{message}</p>}

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {stats.map((stat) => (
            <div key={stat.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <input value={stat.value} onChange={(e) => update(stat.id, "value", e.target.value)} className="w-full rounded-lg border border-white/10 bg-slate-900/50 px-3 py-2 text-sm text-white" placeholder="Value" />
              <input value={stat.label} onChange={(e) => update(stat.id, "label", e.target.value)} className="mt-2 w-full rounded-lg border border-white/10 bg-slate-900/50 px-3 py-2 text-sm text-white" placeholder="Label" />
              <button type="button" onClick={() => save(stat)} className="mt-3 rounded-lg bg-amber-400/20 px-4 py-2 text-xs font-semibold text-amber-300">Save</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
