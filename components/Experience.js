import Section from "./Section";
import Reveal from "./Reveal";
import { experience } from "@/data/content";

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked">
      <div className="space-y-10">
        {experience.map((e) => (
          <Reveal key={e.role}>
            <div className="grid gap-2 sm:grid-cols-[200px_1fr] sm:gap-8">
              <p className="text-sm text-stone-500">{e.period}</p>
              <div>
                <h3 className="text-xl font-medium">{e.role} <span className="font-normal text-stone-500">· {e.company}</span></h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-accent">
                  {e.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
