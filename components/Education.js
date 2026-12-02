import Section from "./Section";
import Reveal from "./Reveal";
import { education } from "@/data/content";

export default function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Education and training">
      <Reveal>
        <ul className="divide-y divide-stone-200 dark:divide-stone-800">
          {education.map((e) => (
            <li key={e.title} className="flex flex-col gap-1 py-4 sm:flex-row sm:justify-between">
              <div><p className="font-medium">{e.title}</p><p className="text-stone-500">{e.place}</p></div>
              <p className="text-sm text-stone-500">{e.period}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
