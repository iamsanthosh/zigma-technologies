const iconMap: Record<string, string> = {
  sun: "☀️",
  wrench: "🔧",
  zap: "⚡",
  cpu: "🤖",
  settings: "⚙️",
  battery: "🔋",
  clipboard: "📋",
};

export function ServiceIcon({ icon }: { icon: string }) {
  return <span className="text-2xl">{iconMap[icon] ?? "✦"}</span>;
}

export function priorityStyles(priority: string) {
  switch (priority) {
    case "very-high":
      return "border-amber-400/40 bg-amber-400/10 text-amber-300";
    case "high":
      return "border-emerald-400/30 bg-emerald-400/10 text-emerald-300";
    case "good":
      return "border-sky-400/30 bg-sky-400/10 text-sky-300";
    default:
      return "border-slate-500/30 bg-slate-500/10 text-slate-300";
  }
}
