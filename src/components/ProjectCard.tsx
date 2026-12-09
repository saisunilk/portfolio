import type { ReactNode } from "react";
import { ExternalLink, Github } from "lucide-react";
import { isPlaceholder, type Project } from "../data/content";

function LinkButton({ href, label, icon }: { href: string; label: string; icon: ReactNode }) {
  const base = "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors";
  if (isPlaceholder(href)) {
    return (
      <span className={`${base} cursor-not-allowed border-line text-muted/60`} title="Link not added yet. Update src/data/content.ts">
        {icon} {label} (link pending)
      </span>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${base} border-line hover:border-accent hover:text-accent`}>
      {icon} {label}
    </a>
  );
}

export default function ProjectCard({ project: p }: { project: Project }) {
  return (
    <article className="grid gap-8 rounded-2xl border border-line bg-panel p-6 md:grid-cols-[1fr_1.2fr] md:p-8">
      <div
        className="flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl border border-line bg-ink"
        role={p.image ? undefined : "img"}
        aria-label={p.image ? undefined : `${p.name} screenshot placeholder`}
      >
        {p.image ? (
          <img src={p.image} alt={`${p.name} screenshot`} loading="lazy" className="h-full w-full object-cover object-top" />
        ) : (
          <div className="px-6 text-center">
            <p className="font-display text-2xl font-semibold text-line">{p.name}</p>
            <p className="mt-2 text-xs text-muted/70">Add a screenshot at /public/projects and set "image" in content.ts</p>
          </div>
        )}
      </div>

      <div>
        <h3 className="font-display text-2xl font-semibold">{p.name}</h3>
        <p className="mt-2 text-sm italic text-muted">{p.problem}</p>
        <p className="mt-4 text-muted">{p.description}</p>
        <ul className="mt-5 list-disc space-y-1.5 pl-5 text-sm text-muted marker:text-line">
          {p.features.map((f) => <li key={f}>{f}</li>)}
        </ul>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
          {p.stack.map((s) => <li key={s} className="rounded-md border border-line px-2.5 py-1 text-xs text-muted">{s}</li>)}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <LinkButton href={p.live} label="Live demo" icon={<ExternalLink size={14} aria-hidden />} />
          <LinkButton href={p.github} label="Source" icon={<Github size={14} aria-hidden />} />
        </div>
      </div>
    </article>
  );
}
