# NEXOR Industrial — B2B Website

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
![Vercel](https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white)

**Live demo:** <https://nexor-industrial-web.vercel.app>

Corporate website for **NEXOR Industrial**, a company that offers precision manufacturing, industrial automation and bionic robotics (robotic end effectors and prostheses) to other companies. It presents their solutions, specifications, case studies and certifications, and turns visitors into leads by sending quote requests straight to the sales team's WhatsApp.

It is a single-page application in React and TypeScript, built with Vite and styled with Tailwind CSS. Pages are handled on the client with React Router, and all the content lives in typed data files, so it can be edited without touching the components.

## Pages

| Route | Page | What it shows |
| --- | --- | --- |
| `/` | Home | Hero with video, product gallery with parallax, control software panel, filterable spec sheet, contact form, certifications, solutions overview, why choose us, case studies and a final call to action. |
| `/soluciones` | Solutions | The 4 service lines: CNC machining, metal structures, automation and maintenance, and tooling. |
| `/soluciones/:slug` | Solution detail | Description, capabilities, target industries and a 5-step work process for each service. |
| `/proyectos` | Projects | Case studies by sector, with client type, what was done and the result. |
| `/calidad` | Quality | Certifications (ISO 9001, ISO 14001, CMM control) and quality values. |
| `/nosotros` | About us | The company's history, mission, vision and values. |
| `/contacto` | Contact | Full form, address, opening hours and Google map. |

Unknown routes lead to the home page. `/#especificaciones` opens the home page at the spec sheet.

## Features

- **WhatsApp lead forms:** the home form and the contact form compose a message with the data and open it in WhatsApp through a `wa.me` link. No backend or database required. The contact form lets the visitor choose the service of interest.
- **Form protection:** hidden honeypot field against bots, phone field that accepts digits only, email validation, removal of `<` and `>` in every field before building the message, and submit buttons disabled until the required fields are filled in.
- **Floating WhatsApp button:** always visible to start a conversation from any page.
- **Filterable spec sheet:** specifications grouped in Industrial, Clinical and Haptic tabs.
- **Control software preview:** simulated panel with metrics and small SVG charts.
- **Motion:** looping hero video, parallax images (`useParallax` hook with `requestAnimationFrame`), reveal on scroll (`Reveal` component with `IntersectionObserver`), headings animated letter by letter and "liquid glass" style cards.
- **Per-page SEO:** the `useDocumentMeta` hook updates the title, description, Open Graph and Twitter tags and the canonical URL on every route. `index.html` includes JSON-LD structured data (`Manufacturer`), plus `robots.txt` and `sitemap.xml`.
- **Navigation:** responsive bar with a mobile menu and a scroll back to the top of the page on every route change.
- **Responsive design:** mobile-first Tailwind classes; the filter tabs scroll horizontally on small screens.

## Tech stack

| Layer | Tools |
| --- | --- |
| UI | React 18, TypeScript |
| Routing | React Router 7 |
| Styles | Tailwind CSS 3, PostCSS, Autoprefixer and custom CSS for the glass effect |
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
│   └── _redirects          # SPA fallback for Netlify-style hosting
├── src/
│   ├── main.tsx            # Entry point and router
│   ├── App.tsx             # Route definitions
│   ├── layouts/            # Shared layout (footer and WhatsApp button)
│   ├── pages/              # One component per route
│   ├── components/         # Sections and UI pieces (Hero, B2BLeadForm, TechSpecsSection…)
│   ├── data/               # Solutions, case studies, stats and certifications
│   ├── hooks/              # useParallax, useDocumentMeta
│   ├── config/site.ts      # Company data, WhatsApp and utilities
│   └── index.css           # Tailwind layers and custom styles
├── tailwind.config.js
├── vite.config.ts
└── vercel.json             # SPA rewrite to index.html
```

## Run it locally

Requirements: [Node.js](https://nodejs.org/) 18 or later.

```bash
git clone https://github.com/jp-software-dev/nexor-web.git
cd nexor-web
npm install
npm run dev
```

Vite prints the local URL (usually <http://localhost:5173>).

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server with hot reload. |
| `npm run build` | Type-checks with `tsc` and builds into `dist/`. |
| `npm run preview` | Serves the production build locally. |

## Customization

- **Company data, WhatsApp, address, opening hours and map:** `src/config/site.ts`.
- **Services, case studies, stats and certifications:** files in `src/data/`. New services get their detail page automatically through their `slug`.
- **SEO:** the `useDocumentMeta` call at the top of each page, plus the base tags and JSON-LD in `index.html`. The domain appears in `src/config/site.ts`, `index.html`, `public/robots.txt` and `public/sitemap.xml`; if it changes, update all four.

## Branches

| Branch | Purpose |
| --- | --- |
| `main` | Main branch and production. |
| `development` | Day-to-day work. Vercel generates a preview; merged into `main` to publish. |

## Real data still pending

These are still sample values and should be replaced before using the site commercially: the contact email (`contacto@tudominio.com`), the address (`src/config/site.ts` and the JSON-LD in `index.html`) and the social network links in `src/components/Footer.tsx`.

## Deployment

Deployed on Vercel. `vercel.json` rewrites every route to `index.html` so React Router can serve direct visits to pages such as `/contacto`. Build command: `npm run build`; output folder: `dist`.
