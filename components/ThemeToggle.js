"use client";

export default function ThemeToggle() {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
  };
  return (
    <button onClick={toggle} aria-label="Toggle dark mode"
      className="rounded-full border border-stone-300 px-3 py-1 text-sm transition hover:border-accent hover:text-accent dark:border-stone-700 dark:hover:border-accent-dark dark:hover:text-accent-dark">
      <span className="dark:hidden">Dark</span><span className="hidden dark:inline">Light</span>
    </button>
  );
}
