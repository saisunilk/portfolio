import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { navItems, profile } from "../data/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    navItems.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const link = (id: string) =>
    `text-sm transition-colors hover:text-text ${active === id ? "text-text" : "text-muted"}`;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors ${scrolled || open ? "border-b border-line bg-ink/85 backdrop-blur" : "border-b border-transparent"}`}>
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <a href="#home" className="font-display text-lg font-semibold tracking-tight">Sunil Kukka</a>

        <ul className="hidden items-center gap-7 md:flex">
          {navItems.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} className={link(n.id)} aria-current={active === n.id ? "page" : undefined}>{n.label}</a>
            </li>
          ))}
          <li>
            <a href={profile.resume} download className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-1.5 text-sm transition-colors hover:border-accent hover:text-accent">
              <Download size={14} aria-hidden /> Resume
            </a>
          </li>
        </ul>

        <button className="md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <ul id="mobile-menu" className="space-y-1 border-t border-line bg-ink px-5 pb-5 pt-3 md:hidden">
          {navItems.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} onClick={() => setOpen(false)} className="block py-2 text-base text-text">{n.label}</a>
            </li>
          ))}
          <li>
            <a href={profile.resume} download className="mt-2 inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm">
              <Download size={14} aria-hidden /> Download resume
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
