import Section from "./Section";
import Reveal from "./Reveal";
import { skills } from "@/data/content";

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="What I work with">
      <Reveal>
        <div className="grid gap-6 sm:grid-cols-2">
          {skills.map((s) => (
            <div key={s.group} className="rounded-xl border border-stone-200 p-5 dark:border-stone-800">
              <h3 className="font-medium">{s.group}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {s.items.map((i) => <li key={i} className="rounded-full bg-stone-100 px-3 py-1 text-sm dark:bg-stone-800">{i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
