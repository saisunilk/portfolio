import Section from "./Section";
import { experience } from "../data/content";

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="relative space-y-12 border-l border-line pl-8 md:pl-10">
        {experience.map((job) => (
          <li key={job.company} className="relative">
            <span className="absolute -left-[37px] top-2 h-2.5 w-2.5 rounded-full bg-accent md:-left-[45px]" aria-hidden />
            <div className="flex flex-wrap items-baseline justify-between gap-x-6">
              <h3 className="font-display text-xl font-semibold">{job.title}</h3>
              <p className="text-sm text-muted">{job.dates}</p>
            </div>
            <p className="mt-1 text-muted">{job.company}, {job.location}</p>
            <ul className="mt-5 max-w-3xl list-disc space-y-2 pl-5 text-muted marker:text-line">
              {job.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
              {job.tech.map((t) => <li key={t} className="rounded-md border border-line px-2.5 py-1 text-xs text-muted">{t}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
