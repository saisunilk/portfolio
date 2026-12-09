import type { ReactNode } from "react";

interface Props { id: string; title: string; intro?: string; children: ReactNode }

export default function Section({ id, title, intro, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <h2 id={`${id}-title`} className="font-display text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>
        {intro && <p className="mt-3 max-w-xl text-muted">{intro}</p>}
        <div className="mt-10 md:mt-14">{children}</div>
      </div>
    </section>
  );
}
