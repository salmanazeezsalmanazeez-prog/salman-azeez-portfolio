import { profile } from "@/data/content";

export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-5xl px-5 pb-12 pt-20 sm:px-8 sm:pb-20 sm:pt-32">
      <p className="text-sm font-medium uppercase tracking-widest text-accent dark:text-accent-dark">{profile.title}</p>
      <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight tracking-tight sm:text-6xl">{profile.headline}</h1>
      <p className="mt-6 max-w-2xl text-lg text-stone-600 dark:text-stone-400">{profile.intro}</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <a href="#work" className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:opacity-90">View my work</a>
        <a href={profile.links.behance} target="_blank" rel="noreferrer" className="rounded-full border border-stone-300 px-6 py-3 text-sm font-medium transition hover:-translate-y-0.5 hover:border-accent dark:border-stone-700 dark:hover:border-accent-dark">Behance portfolio</a>
        <a href="#contact" className="px-3 py-3 text-sm font-medium text-stone-600 underline-offset-4 hover:underline dark:text-stone-400">Get in touch</a>
      </div>
    </section>
  );
}
