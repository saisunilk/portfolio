import { useState, type ChangeEvent, type FormEvent } from "react";
import { Github, Linkedin, Mail, Loader2 } from "lucide-react";
import Section from "./Section";
import { profile } from "../data/content";

type Fields = { name: string; email: string; subject: string; message: string };
type Status = "idle" | "sending" | "success" | "error";

const empty: Fields = { name: "", email: "", subject: "", message: "" };

function validate(v: Fields): Partial<Fields> {
  const e: Partial<Fields> = {};
  if (v.name.trim().length < 2) e.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "Enter a valid email address.";
  if (v.subject.trim().length < 3) e.subject = "Add a short subject.";
  if (v.message.trim().length < 10) e.message = "Write at least 10 characters.";
  return e;
}

export default function Contact() {
  const [values, setValues] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [note, setNote] = useState("");

  const set = (k: keyof Fields) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((p) => ({ ...p, [k]: e.target.value }));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    const key = import.meta.env.VITE_WEB3FORMS_KEY;
    if (!key) {
      setStatus("error");
      setNote(`The form isn't configured yet. Email me directly at ${profile.email}.`);
      return;
    }
    const honeypot = (e.currentTarget.elements.namedItem("botcheck") as HTMLInputElement | null)?.checked;
    if (honeypot) return;

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: key, ...values, from_name: "Portfolio contact form" }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || "Request failed");
      setStatus("success");
      setNote("Message sent. I'll reply to your email soon.");
      setValues(empty);
    } catch {
      setStatus("error");
      setNote(`Couldn't send your message. Try again, or email ${profile.email}.`);
    }
  }

  const field = "mt-2 w-full rounded-lg border border-line bg-panel px-4 py-3 text-text placeholder:text-muted/50 focus:border-accent";
  const err = (id: string, m?: string) => m && <p id={`${id}-err`} className="mt-1.5 text-sm text-red-400">{m}</p>;

  return (
    <Section id="contact" title="Contact" intro="Hiring for an internship or full-time role, or have a project in mind? Send a message.">
      <div className="grid gap-12 md:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4">
          <a href={`mailto:${profile.email}`} className="flex items-center gap-3 text-muted transition-colors hover:text-text"><Mail size={18} aria-hidden /> {profile.email}</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted transition-colors hover:text-text"><Linkedin size={18} aria-hidden /> LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted transition-colors hover:text-text"><Github size={18} aria-hidden /> GitHub</a>
        </div>

        <form onSubmit={onSubmit} noValidate className="space-y-5" aria-describedby="form-status">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="text-sm">Name</label>
              <input id="name" name="name" autoComplete="name" value={values.name} onChange={set("name")} className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />
              {err("name", errors.name)}
            </div>
            <div>
              <label htmlFor="email" className="text-sm">Email</label>
              <input id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={set("email")} className={field} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} />
              {err("email", errors.email)}
            </div>
          </div>
          <div>
            <label htmlFor="subject" className="text-sm">Subject</label>
            <input id="subject" name="subject" value={values.subject} onChange={set("subject")} className={field} aria-invalid={!!errors.subject} aria-describedby={errors.subject ? "subject-err" : undefined} />
            {err("subject", errors.subject)}
          </div>
          <div>
            <label htmlFor="message" className="text-sm">Message</label>
            <textarea id="message" name="message" rows={5} value={values.message} onChange={set("message")} className={field} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined} />
            {err("message", errors.message)}
          </div>
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />

          <div className="flex flex-wrap items-center gap-4">
            <button type="submit" disabled={status === "sending"} className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-ink transition-opacity hover:opacity-90 disabled:opacity-60">
              {status === "sending" && <Loader2 size={16} className="animate-spin" aria-hidden />}
              {status === "sending" ? "Sending" : "Send message"}
            </button>
            <p id="form-status" role="status" aria-live="polite" className={`text-sm ${status === "error" ? "text-red-400" : "text-emerald-400"}`}>{note}</p>
          </div>
        </form>
      </div>
    </Section>
  );
}
