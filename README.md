# Vinci Hair Clinic — new website

Built with [Astro](https://astro.build), deployed on Vercel.

## Run locally
```bash
npm install
npm run dev      # http://localhost:4321
```

## Structure
- `src/pages/index.astro` — homepage (hero, menus, regulators, Why Vinci, Our Services)
- `public/assets/` — fonts, images, icons, logos (served as-is at `/assets/...`)

Note: Myriad Pro is self-hosted in `public/assets/fonts` — confirm the web licence before launch.

## Pages
- `/` — homepage (`src/pages/index.astro`, sections in `src/components/home/`)
- `/female-hair-loss` — Female Hair Loss LP (`src/pages/female-hair-loss.astro`, sections in `src/components/female-lp/`, styles `src/styles/female-lp.css`, behaviour `src/scripts/female-lp.js`)

## To review before launch (homepage)
- Patient stories: replace placeholder quotes/names (stories 2–4) and add real videos (`src/components/home/Testimonial.astro`)
- How it works: card details for steps 2–4 are draft copy (`src/components/home/HowItWorks.astro`)
- FAQ answers are draft copy (`src/components/home/Faq.astro`)
- Blog and footer links point to planned URLs; check they exist
- Ask Vinci content lives in `src/data/ask-vinci.ts`

## To wire up before launch (female LP)
- Remove the `noindex` robots meta in `src/layouts/Base.astro`
- Lead form submit → CRM/endpoint (`TODO` in `src/scripts/female-lp.js`)
- Ask Vinci free-text questions → real assistant API (preset chips work offline)
- Placeholders still in copy: GMC/NMC numbers, Head Nurse & Trichologist names/photos, blood test price, FAQ prices
