# Ayaz Khan — Developer's Blueprint Portfolio

A premium, dark-themed, interactive personal portfolio built with **React + Vite + Tailwind CSS**.

## Run locally

```bash
npm install
npm run dev      # development server
npm run build    # production build to /dist
npm run preview  # preview the production build
```

## Structure

```
src/
  App.jsx               — app shell, theme + loader state
  data.js               — ALL content lives here (single source of truth)
  hooks.js              — scroll-reveal, count-up, reduced-motion hooks
  reveal.css            — reveal animation classes
  components/
    Loader.jsx          — "AK" initial loading animation
    CustomCursor.jsx    — dot + ring cursor (desktop, fine pointers only)
    ScrollProgress.jsx  — top scroll progress bar
    Navbar.jsx          — nav + mobile menu + theme toggle
    Hero.jsx            — hero with animated floating code editor
    About.jsx           — bio card + academic timeline
    Achievements.jsx    — animated counters (9.7 SGPA, 100/100, 2× FCD)
    Skills.jsx          — expandable skill categories
    Projects.jsx        — project cards (+ ResumeButton export)
    Journey.jsx         — "Currently Building Myself" roadmap
    Terminal.jsx        — interactive terminal (help/about/skills/projects/…)
    Contact.jsx         — contact channels + form
    Footer.jsx
```

## Adding your real links

Edit **`src/data.js`** — the `links` object:

```js
export const links = {
  email: 'your.email@example.com',
  github: 'https://github.com/your-username',
  linkedin: 'https://www.linkedin.com/in/your-username',
  resume: '/Ayaz_Khan_Resume.pdf', // place the PDF in /public
};
```

Also set `github` / `demo` per project in the `projects` array, and drop real
screenshots into `/public` and reference them in the project cards
(`ProjectCard` in `src/components/Projects.jsx`).

The contact form currently validates and acknowledges locally — connect it to
a service like Formspree or your own endpoint when ready.

## Notes

- Accessibility: keyboard navigation, focus rings, ARIA labels throughout.
- Respects `prefers-reduced-motion` (cursor, counters, reveals, animations).
- SEO: full meta + Open Graph + JSON-LD Person schema in `index.html`.
- Dark theme by default; light theme via the toggle (preference saved).
