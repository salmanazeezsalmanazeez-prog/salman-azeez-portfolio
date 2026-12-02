# Salman Azeez | UI/UX Portfolio

A responsive, dark-mode-ready portfolio for a UI/UX Designer, built with Next.js (App Router) and Tailwind CSS. No API keys or environment variables needed.

**Suggested repository name:** `salman-azeez-portfolio`

## Tech stack
Next.js 14, React 18, Tailwind CSS 3. System fonts only, so no external font requests.

## Run locally
Requires Node.js 18.17 or newer.

```bash
npm install
npm run dev
```
Open http://localhost:3000. For a production check: `npm run build && npm start`.

## Customize
- **All content** (name, headline, projects, experience, skills, education, links) is in `data/content.js`.
- **Add a project:** copy an object in the `projects` array.
- **Colors/fonts:** `tailwind.config.js` (`accent` color, font stacks).
- **Sections:** order is set in `app/page.js`; each section is one file in `components/`.
- **Project images:** drop files in `public/` and add an `<img>` or `next/image` in `components/Projects.js`.

## Structure
```
app/         layout, page, global styles
components/  Navbar, Hero, Projects, About, Skills, Experience, Education, Contact, Reveal, Section, ThemeToggle
data/        content.js (single source of content)
public/      static assets
```

## Deploy
Push to GitHub and import the repo in Vercel. No configuration is needed.
