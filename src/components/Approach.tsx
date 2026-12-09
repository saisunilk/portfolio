import Section from "./Section";
import { approach } from "../data/content";

export default function Approach() {
  return (
    <Section id="approach" title="What I bring">
      <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {approach.map((a) => (
          <div key={a.title}>
            <dt className="font-display text-lg font-semibold">{a.title}</dt>
            <dd className="mt-2 text-muted">{a.text}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
