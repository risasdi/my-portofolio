# Risas Daud Ibrahim | Portfolio

**EN** · A bilingual, static portfolio featuring web development projects, work experience, and a browser-based tool for building campaign links.

**ID** · Portofolio statis dalam bahasa Inggris dan Indonesia yang menampilkan proyek pengembangan web, pengalaman kerja, dan alat pembuat tautan kampanye langsung di browser.

## Features / Fitur

- **Case Study** — Nusantara Indah Property and IRIS Official, with project previews and links to the live sites.
- **UTM & WA Lead Link Builder** — Generate campaign URLs with UTM parameters or WhatsApp links with prefilled messages.
- **About** — Work history, qualifications, contact links, and a downloadable CV.

## Tech stack

Astro 7 (static output and ClientRouter), Tailwind CSS 4, and TypeScript. Project images in `docs/assets/` are imported at build time.

## Local setup / Menjalankan secara lokal

Use Node.js 24 and npm. From the project root, run

```sh
npm ci
npm run dev
```

Open [English](http://localhost:4321/) or [Bahasa Indonesia](http://localhost:4321/id/) in your browser.

| Command | Purpose |
| --- | --- |
| `npm test` | Test UTM and WhatsApp link generation |
| `npm run check` | Run Astro diagnostics and type checks |
| `npm run build` | Run checks and generate the static site in `dist/` |
| `npm run preview` | Preview the production build locally |

For deployment, set `SITE_URL` to the production origin before building. It defaults to `http://localhost:4321`.
