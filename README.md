# Risas Daud Ibrahim · Personal portfolio

[English](https://risasdaud.vercel.app/) · [Bahasa Indonesia](https://risasdaud.vercel.app/id) · [Case studies](https://risasdaud.vercel.app/case-study) · [Try the link builder](https://risasdaud.vercel.app/mini-app)

I built this bilingual portfolio to show how my web development and marketing work fit together. The case studies cover Nusantara Indah Property and IRIS Official. The link builder lets visitors try a small part of my campaign workflow in their browser.

Portofolio dua bahasa ini menghubungkan pekerjaan saya di bidang pengembangan web dan pemasaran digital. Pengunjung bisa membaca studi kasus Nusantara Indah Property dan IRIS Official, lalu mencoba membuat tautan kampanye langsung di browser.

<p align="center">
  <a href="https://risasdaud.vercel.app/"><img src="docs/previews/desktop-en.png" alt="English homepage on desktop" width="74%"></a>
  <a href="https://risasdaud.vercel.app/id"><img src="docs/previews/mobile-id.png" alt="Beranda bahasa Indonesia di ponsel" width="21%"></a>
</p>

## Explore the site / Jelajahi website

| English | Indonesia | What's inside |
| --- | --- | --- |
| [Case studies](https://risasdaud.vercel.app/case-study) | [Studi kasus](https://risasdaud.vercel.app/id/case-study) | Project previews, my contributions and links to the live sites |
| [Link builder](https://risasdaud.vercel.app/mini-app) | [Pembuat tautan](https://risasdaud.vercel.app/id/mini-app) | UTM campaign URLs and WhatsApp links with prefilled messages |
| [About](https://risasdaud.vercel.app/about) | [Tentang saya](https://risasdaud.vercel.app/id/about) | Experience, qualifications, contact links and CV |

### UTM & WhatsApp link builder

A campaign link can already contain a query string or a page anchor. The builder replaces duplicate campaign tags while keeping unrelated parameters and the anchor. For WhatsApp, it accepts Indonesian local and international number formats and encodes the message for the URL.

Pembuat tautan mempertahankan parameter lain dan penanda bagian halaman saat memperbarui tag UTM. Untuk WhatsApp, pengguna bisa memasukkan nomor lokal atau internasional, meninjau pesan, lalu menyalin tautannya.

[Link logic](src/lib/links.ts) · [Browser interactions](src/scripts/builder.ts) · [Four automated tests](tests/links.test.mjs)

## Architecture / Struktur proyek

Astro 7 generates static HTML for four pages in each language. ClientRouter handles navigation. The project uses TypeScript and Tailwind CSS 4.

| Path | Responsibility |
| --- | --- |
| [src/i18n](src/i18n/) | English and Indonesian text, locale selection and page URLs |
| [src/pages](src/pages/) | Static routes, sitemap and robots.txt |
| [src/views](src/views/) and [src/components](src/components/) | Page layouts and reusable interface elements |
| [src/styles/global.css](src/styles/global.css) | Design tokens and shared styles |
| [docs/assets](docs/assets/) | Project previews imported at build time |

## Local setup / Menjalankan secara lokal

Use Node.js 24 and npm. Jalankan perintah berikut dari folder utama proyek.

```sh
npm ci
npm run dev
```

Open [English](http://localhost:4321/) or [Bahasa Indonesia](http://localhost:4321/id) in your browser.

| Command | Purpose / Fungsi |
| --- | --- |
| `npm test` | Test campaign links and input validation · Uji tautan dan validasi masukan |
| `npm run check` | Run Astro and TypeScript checks · Periksa tipe dan komponen |
| `npm run build` | Check and generate static files in `dist/` · Bangun website statis |
| `npm run preview` | Preview the production build · Tinjau hasil build lokal |

For deployment, set `SITE_URL` to the production origin before building. The default is `http://localhost:4321`. Publish the contents of `dist/`.

Untuk publikasi, isi `SITE_URL` dengan alamat website produksi sebelum menjalankan build, lalu gunakan folder `dist/` sebagai direktori keluaran.
