# NEXOR Industrial — B2B Website

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
![Vercel](https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white)

**Live demo:** <https://nexor.vanguarddevsec.com> (also at <https://nexor-industrial-web.vercel.app>)

Corporate website for **NEXOR Industrial**, a company offering precision manufacturing, industrial automation and bionic robotics (robotic end-effectors and prostheses) to other businesses. The site presents its solutions, specs, success cases and certifications, and turns visitors into leads by sending quote requests straight to the sales team's WhatsApp.

It is a React + TypeScript single-page application built with Vite and styled with Tailwind CSS. Pages are handled on the client with React Router, and all content lives in typed data files so it can be edited without touching the components.

## Pages

| Route | Page | What it shows |
| --- | --- | --- |
| `/` | Home | Video hero, product "habitat" gallery with parallax, control-software dashboard, spec sheet with filters, lead form, certifications bar, solutions overview, why us, success cases and a final call to action. |
| `/soluciones` | Solutions | The 4 service lines: CNC machining, metal structures, automation & maintenance, and tooling. |
| `/soluciones/:slug` | Solution detail | Description, capabilities, target industries and the 5-step work process for each service. |
| `/proyectos` | Projects | Success cases by sector, with the client type, what was done and the result. |
| `/calidad` | Quality | Certifications (ISO 9001, ISO 14001, CMM control) and quality values. |
| `/nosotros` | About | Company story, mission and vision, and values. |
| `/contacto` | Contact | Full contact form, address, hours and an embedded Google Map. |

Unknown routes fall back to the home page. `/#especificaciones` opens the home page at the spec sheet.

## Features

- **WhatsApp lead forms** — The home form and the contact page build a pre-written message from the visitor's data and open it in WhatsApp through a `wa.me` link. No backend or database is needed. The contact form also lets the visitor pick which service they need.
- **Form protection** — Hidden honeypot field to stop bots, phone input that only accepts digits, email check, removal of `<` and `>` from every field before building the message, and submit buttons that stay disabled until the required fields are filled.
- **Floating WhatsApp button** — Always visible, so visitors can start a chat from any page.
- **Spec sheet with filters** — Technical specs grouped into Industrial, Clinical and Haptic tabs.
- **Control software preview** — A mock dashboard with live-style metrics and small charts drawn in SVG.
- **Motion** — Looping video hero, parallax images (`useParallax` hook with `requestAnimationFrame`), fade-up on scroll (`Reveal` component with `IntersectionObserver`), letter-by-letter animated headings and a "liquid glass" card style.
- **SEO per page** — A `useDocumentMeta` hook updates the title, description, Open Graph and Twitter tags and the canonical URL on every route. `index.html` includes JSON-LD structured data (`Manufacturer`) plus `robots.txt` and `sitemap.xml`.
- **Navigation details** — Responsive navbar with a mobile menu, and scroll-to-top on every route change.
- **Responsive layout** — Mobile-first Tailwind classes; filter tabs become horizontal scrolls on small screens.

## Tech stack

| Layer | Tools |
| --- | --- |
| UI | React 18, TypeScript |
| Routing | React Router 7 |
| Styles | Tailwind CSS 3, PostCSS, Autoprefixer, custom CSS for glass effects |
| Icons | Lucide React |
| Build | Vite 5 |
| Fonts | Inter (Google Fonts) |
| Hosting | Vercel |

## Project structure

```
nexor-web/
├── index.html              # Base meta tags, JSON-LD and fonts
├── public/
│   ├── assets/             # Favicon and images
│   ├── robots.txt
│   ├── sitemap.xml
│   └── _redirects          # SPA fallback for Netlify-style hosts
├── src/
│   ├── main.tsx            # App entry and router setup
│   ├── App.tsx             # Route definitions
│   ├── layouts/            # Shared layout (footer and floating WhatsApp button)
│   ├── pages/              # One component per route
│   ├── components/         # Sections and UI pieces (Hero, B2BLeadForm, TechSpecsSection…)
│   ├── data/               # Solutions, success cases, stats and certifications
│   ├── hooks/              # useParallax, useDocumentMeta
│   ├── config/site.ts      # Company data, WhatsApp number and helpers
│   └── index.css           # Tailwind layers and custom styles
├── tailwind.config.js
├── vite.config.ts
└── vercel.json             # SPA rewrite to index.html
```

## Run it locally

Requirements: [Node.js](https://nodejs.org/) 18 or newer.

```bash
git clone https://github.com/jp-software-dev/nexor-web.git
cd nexor-web
npm install
npm run dev
```

Vite prints the local URL (usually <http://localhost:5173>).

| Script | What it does |
| --- | --- |
| `npm run dev` | Starts the development server with hot reload. |
| `npm run build` | Type-checks with `tsc` and builds the production files into `dist/`. |
| `npm run preview` | Serves the production build locally. |

## Customization

- **Company data, WhatsApp number, address, hours and map:** `src/config/site.ts`.
- **Services, success cases, stats and certifications:** the files in `src/data/`. New services get their own detail page automatically through their `slug`.
- **SEO:** the `useDocumentMeta` call at the top of each page, plus the base tags and JSON-LD in `index.html`. The domain appears in `src/config/site.ts`, `index.html`, `public/robots.txt` and `public/sitemap.xml`; change it in all four if it moves.

## Branches

| Branch | Purpose |
| --- | --- |
| `main` | Default branch and production. |
| `development` | Day-to-day work. Vercel builds a preview from it; merge into `main` to publish. |

## Pending real data

These are still placeholders and should be replaced before using the site commercially: contact email (`contacto@tudominio.com`), street address (`src/config/site.ts` and the JSON-LD in `index.html`) and the social media links in `src/components/Footer.tsx`.

## Deployment

Deployed on Vercel. `vercel.json` rewrites every route to `index.html` so React Router can handle direct visits to pages like `/contacto`. Build command: `npm run build`; output folder: `dist`.
