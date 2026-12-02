import ThemeToggle from "./ThemeToggle";
import { profile } from "@/data/content";

const links = [["Work", "#work"], ["About", "#about"], ["Skills", "#skills"], ["Experience", "#experience"], ["Contact", "#contact"]];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-stone-200/70 bg-stone-50/85 backdrop-blur dark:border-stone-800/70 dark:bg-stone-950/85">
      <nav className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="font-display text-lg">{profile.name}</a>
        <div className="flex items-center gap-5 text-sm">
          <ul className="hidden gap-5 md:flex">
            {links.map(([label, href]) => (
              <li key={href}><a href={href} className="text-stone-600 transition hover:text-accent dark:text-stone-400 dark:hover:text-accent-dark">{label}</a></li>
            ))}
          </ul>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
