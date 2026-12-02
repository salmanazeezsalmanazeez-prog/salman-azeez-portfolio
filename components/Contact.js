import Section from "./Section";
import { profile } from "@/data/content";

const row = "flex items-center justify-between rounded-xl border border-stone-200 px-5 py-4 transition hover:-translate-y-0.5 hover:border-accent dark:border-stone-800 dark:hover:border-accent-dark";

export default function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Let's talk about your product">
      <p className="mb-8 max-w-xl text-lg text-stone-600 dark:text-stone-400">I'm open to UI/UX design opportunities. Based in {profile.location}.</p>
      <div className="grid max-w-2xl gap-3">
        <a className={row} href={`mailto:${profile.email}`}><span className="text-stone-500">Email</span><span className="break-all text-right">{profile.email}</span></a>
        <a className={row} href={`tel:${profile.phone.replace(/\s/g, "")}`}><span className="text-stone-500">Phone</span><span>{profile.phone}</span></a>
        <a className={row} href={profile.links.linkedin} target="_blank" rel="noreferrer"><span className="text-stone-500">LinkedIn</span><span>salman-azeez</span></a>
        <a className={row} href={profile.links.behance} target="_blank" rel="noreferrer"><span className="text-stone-500">Behance</span><span>salmanazeez3</span></a>
      </div>
      <footer className="mt-16 text-sm text-stone-500">© {new Date().getFullYear()} {profile.name}</footer>
    </Section>
  );
}
