"use client";

import { useEffect, useMemo, useState } from "react";
import { AdminNav } from "@/components/admin/AdminNav";

type ContentEntry = {
  id: string;
  key: string;
  value: string;
  page: string;
  section: string;
  label: string;
  type: string;
};

export default function AdminContentPage() {
  const [entries, setEntries] = useState<ContentEntry[]>([]);
  const [filter, setFilter] = useState("all");
  const [saving, setSaving] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/content")
      .then((res) => res.json())
      .then(setEntries)
      .catch(() => setMessage("Failed to load content"));
  }, []);

  const pages = useMemo(() => ["all", ...Array.from(new Set(entries.map((e) => e.page)))], [entries]);

  const filtered = filter === "all" ? entries : entries.filter((e) => e.page === filter);

  async function saveEntry(entry: ContentEntry) {
    setSaving(entry.key);
    setMessage("");
    const response = await fetch("/api/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: entry.key, value: entry.value }),
    });
    setSaving(null);
    setMessage(response.ok ? `Saved ${entry.key}` : "Save failed — are you logged in?");
  }

  function updateLocal(key: string, value: string) {
    setEntries((prev) => prev.map((entry) => (entry.key === key ? { ...entry, value } : entry)));
  }

  return (
    <div className="flex min-h-[70vh] flex-col lg:flex-row">
      <AdminNav />
      <div className="flex-1 p-6 lg:p-10">
        <h1 className="text-2xl font-bold text-white">Site Content</h1>
        <p className="mt-2 text-sm text-slate-400">Edit every label and text block by key.</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {pages.map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => setFilter(page)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold uppercase tracking-wider ${
                filter === page ? "bg-amber-400/20 text-amber-300" : "bg-white/5 text-slate-400"
              }`}
            >
              {page}
            </button>
          ))}
        </div>

        {message && <p className="mt-4 text-sm text-emerald-300">{message}</p>}

        <div className="mt-6 space-y-4">
          {filtered.map((entry) => (
            <div key={entry.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="rounded bg-white/5 px-2 py-0.5">{entry.page}</span>
                <span className="rounded bg-white/5 px-2 py-0.5">{entry.section}</span>
                <code className="text-amber-300/80">{entry.key}</code>
              </div>
              <label className="mb-2 block text-sm font-medium text-white">{entry.label}</label>
              {entry.type === "textarea" ? (
                <textarea
                  rows={4}
                  value={entry.value}
                  onChange={(e) => updateLocal(entry.key, e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-slate-900/50 px-3 py-2 text-sm text-white focus:border-amber-400/50 focus:outline-none"
                />
              ) : (
                <input
                  value={entry.value}
                  onChange={(e) => updateLocal(entry.key, e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-slate-900/50 px-3 py-2 text-sm text-white focus:border-amber-400/50 focus:outline-none"
                />
              )}
              <button
                type="button"
                onClick={() => saveEntry(entry)}
                disabled={saving === entry.key}
                className="mt-3 rounded-lg bg-amber-400/20 px-4 py-2 text-xs font-semibold text-amber-300 hover:bg-amber-400/30 disabled:opacity-50"
              >
                {saving === entry.key ? "Saving..." : "Save"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
