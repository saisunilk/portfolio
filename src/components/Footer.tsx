import { Github, Linkedin, Mail } from "lucide-react";
import { navItems, profile } from "../data/content";

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <p className="font-display text-lg font-semibold">{profile.name}</p>
          <p className="text-sm text-muted">{profile.role}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {navItems.map((n) => <li key={n.id}><a href={`#${n.id}`} className="transition-colors hover:text-text">{n.label}</a></li>)}
          </ul>
        </nav>
        <div className="flex items-center gap-4 text-muted">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-text"><Github size={18} /></a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-text"><Linkedin size={18} /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="hover:text-text"><Mail size={18} /></a>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-6xl px-5 text-sm text-muted md:px-8">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
    </footer>
  );
}
