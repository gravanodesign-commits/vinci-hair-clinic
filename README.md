# Vinci Hair Clinic — new website

Built with [Astro](https://astro.build), deployed on Vercel.

## Run locally
```bash
npm install
npm run dev      # http://localhost:4321
```

## Structure
- `src/pages/index.astro` — homepage
- `public/assets/` — fonts, images, icons, logos (served as-is at `/assets/...`)

Note: Myriad Pro is self-hosted in `public/assets/fonts` — confirm the web licence before launch.

## Pages
- `/` — homepage (`src/pages/index.astro`, sections in `src/components/home/`, styles `src/styles/home.css`, behaviour `src/scripts/home.js`, assets `public/assets/home/`). Sections: hero, regulators, services, how it works, why Vinci, team, patient stories, blog, FAQ, footer.
- Ask Vinci widget is shared: `src/components/shared/AskVinci.astro`, `src/styles/ask-vinci.css`, `src/scripts/ask-vinci.js`
- `/female-hair-loss` — Female Hair Loss LP (`src/pages/female-hair-loss.astro`, sections in `src/components/female-lp/`, styles `src/styles/female-lp.css`, behaviour `src/scripts/female-lp.js`)

## To wire up before launch (female LP)
- Remove the `noindex` robots meta in `src/layouts/Base.astro`
- Lead form submit → CRM/endpoint (`TODO` in `src/scripts/female-lp.js`)
- Ask Vinci free-text questions → real assistant API (preset chips work offline)
- Placeholders still in copy: GMC/NMC numbers, Head Nurse & Trichologist names/photos, blood test price, FAQ prices

## To wire up before launch (homepage)
- Patient stories: add video URLs (`video` in `src/components/home/Testimonial.astro`) and a real review to replace the placeholder quote
- How it works: steps 2–4 card copy follows the step-1 pattern — confirm with the team
- FAQ answers and blog links/articles are placeholders until the CMS is connected
- Ask Vinci answers are the female-LP set (they mention "the form on this page") — adapt per page when the real assistant is wired up
