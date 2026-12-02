import Section from "./Section";
import { about, profile } from "@/data/content";

export default function About() {
  return (
    <Section id="about" eyebrow="About" title="Design with a customer's point of view">
      <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-stone-700 dark:text-stone-300">
        {about.map((t) => <p key={t}>{t}</p>)}
        <p className="text-base text-stone-500">Languages: {profile.languages.join(", ")}</p>
      </div>
    </Section>
  );
}
