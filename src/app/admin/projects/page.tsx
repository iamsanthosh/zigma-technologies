"use client";

import { useEffect, useState } from "react";
import { AdminNav } from "@/components/admin/AdminNav";

type Project = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  client: string | null;
  outcome: string | null;
  sortOrder: number;
};

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/projects").then((r) => r.json()).then(setProjects);
  }, []);

  function update(id: string, field: keyof Project, value: string | number) {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, [field]: value } : p)));
  }

  async function save(project: Project) {
    const response = await fetch("/api/projects", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(project),
    });
    setMessage(response.ok ? `Saved ${project.title}` : "Save failed");
  }

  return (
    <div className="flex min-h-[70vh] flex-col lg:flex-row">
      <AdminNav />
      <div className="flex-1 p-6 lg:p-10">
        <h1 className="text-2xl font-bold text-white">Projects</h1>
        {message && <p className="mt-2 text-sm text-emerald-300">{message}</p>}

        <div className="mt-6 space-y-6">
          {projects.map((project) => (
            <div key={project.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="grid gap-3 md:grid-cols-2">
                <input value={project.title} onChange={(e) => update(project.id, "title", e.target.value)} className="rounded-lg border border-white/10 bg-slate-900/50 px-3 py-2 text-sm text-white" />
                <input value={project.category} onChange={(e) => update(project.id, "category", e.target.value)} className="rounded-lg border border-white/10 bg-slate-900/50 px-3 py-2 text-sm text-white" />
                <input value={project.client ?? ""} onChange={(e) => update(project.id, "client", e.target.value)} className="rounded-lg border border-white/10 bg-slate-900/50 px-3 py-2 text-sm text-white" placeholder="Client" />
                <input value={project.outcome ?? ""} onChange={(e) => update(project.id, "outcome", e.target.value)} className="rounded-lg border border-white/10 bg-slate-900/50 px-3 py-2 text-sm text-white" placeholder="Outcome" />
              </div>
              <textarea value={project.description} onChange={(e) => update(project.id, "description", e.target.value)} rows={3} className="mt-3 w-full rounded-lg border border-white/10 bg-slate-900/50 px-3 py-2 text-sm text-white" />
              <button type="button" onClick={() => save(project)} className="mt-3 rounded-lg bg-amber-400/20 px-4 py-2 text-xs font-semibold text-amber-300">Save</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
