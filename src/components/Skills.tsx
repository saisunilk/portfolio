import Section from "./Section";
import { skillGroups } from "../data/content";

export default function Skills() {
  return (
    <Section id="skills" title="Technical skills" intro="Technologies I have used in my projects and internship.">
      <div className="grid gap-x-10 gap-y-10 md:grid-cols-2">
        {skillGroups.map((g) => (
          <div key={g.title} className="border-l border-line pl-5">
            <h3 className="font-display text-lg font-semibold">{g.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li key={s} className="rounded-md border border-line bg-panel px-3 py-1.5 text-sm text-muted">{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
