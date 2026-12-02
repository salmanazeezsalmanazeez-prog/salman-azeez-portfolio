import Section from "./Section";
import Reveal from "./Reveal";
import { projects } from "@/data/content";

const Label = ({ children }) => <h4 className="text-xs font-semibold uppercase tracking-widest text-stone-500">{children}</h4>;

export default function Projects() {
  return (
    <Section id="work" eyebrow="Selected work" title="Product design projects">
      <div className="space-y-8">
        {projects.map((p) => {
          const slug = p.name.toLowerCase();
          return (
            <Reveal key={p.name}>
              <article className="rounded-2xl border border-stone-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg dark:border-stone-800 dark:bg-stone-900 sm:p-8">
                <p className="text-sm text-accent dark:text-accent-dark">{p.type}</p>
                <h3 className="mt-1 font-display text-3xl">{p.name}</h3>

                <div className="-mx-2 mt-6 flex gap-4 overflow-x-auto px-2 pb-2">
                  {[1, 2, 3].map((n) => (
                    <img
                      key={n}
                      src={`/${slug}-${n}.png`}
                      alt={`${p.name} app screen ${n}`}
                      loading="lazy"
                      className="h-80 w-auto shrink-0 rounded-2xl border border-stone-200 shadow-sm dark:border-stone-700 sm:h-96"
                    />
                  ))}
                </div>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  <div className="space-y-5">
                    <div><Label>Problem</Label><p className="mt-1">{p.problem}</p></div>
                    <div><Label>Solution</Label><p className="mt-1">{p.solution}</p></div>
                    <div><Label>Outcome</Label><p className="mt-1">{p.outcome}</p></div>
                  </div>
                  <div>
                    <Label>My contribution</Label>
                    <ul className="mt-2 list-disc space-y-2 pl-5 marker:text-accent">
                      {p.contribution.map((c) => <li key={c}>{c}</li>)}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-stone-200 pt-5 dark:border-stone-800">
                  <ul className="flex flex-wrap gap-2">
                    {p.tools.map((t) => <li key={t} className="rounded-full bg-stone-100 px-3 py-1 text-xs dark:bg-stone-800">{t}</li>)}
                  </ul>
                  <a href={p.link} target="_blank" rel="noreferrer" className="text-sm font-medium text-accent hover:underline dark:text-accent-dark">See on Behance →</a>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}