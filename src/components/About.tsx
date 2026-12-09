import Section from "./Section";
import { about, profile } from "../data/content";
import { GraduationCap, MapPin } from "lucide-react";

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="grid gap-12 md:grid-cols-[1.6fr_1fr]">
        <div className="space-y-5 text-lg leading-relaxed text-muted">
          {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </div>
        <dl className="space-y-6 self-start rounded-2xl border border-line bg-panel p-6">
          <div className="flex gap-3">
            <GraduationCap className="mt-1 shrink-0 text-accent" size={20} aria-hidden />
            <div>
              <dt className="font-medium">{about.education.degree}</dt>
              <dd className="text-sm text-muted">{about.education.school}, {about.education.years}</dd>
            </div>
          </div>
          <div className="flex gap-3">
            <MapPin className="mt-1 shrink-0 text-accent" size={20} aria-hidden />
            <div>
              <dt className="font-medium">Based in</dt>
              <dd className="text-sm text-muted">{profile.location}</dd>
            </div>
          </div>
        </dl>
      </div>
    </Section>
  );
}
