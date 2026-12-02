import Reveal from "./Reveal";

export default function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="mx-auto max-w-5xl scroll-mt-16 px-5 py-16 sm:px-8 sm:py-24">
      <Reveal>
        <p className="text-sm font-medium uppercase tracking-widest text-accent dark:text-accent-dark">{eyebrow}</p>
        <h2 className="mt-2 font-display text-3xl tracking-tight sm:text-4xl">{title}</h2>
      </Reveal>
      <div className="mt-10">{children}</div>
    </section>
  );
}
