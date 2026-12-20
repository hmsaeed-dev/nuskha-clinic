# Nuskha

Offline-first, keyboard-driven homoeopathic OPD workspace for Windows. Instant patient recall, longitudinal records, local SQL storage, and zero internet dependency.

- **Live site:** https://nuskha.hmsaeed.com
- **Source code:** https://github.com/hmsaeed-dev/nuskha-clinic
- **Built by:** [Hafiz Muhammad Saeed](https://hmsaeed.com) · [@hmsaeed-dev](https://github.com/hmsaeed-dev)

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # lint the codebase
```

## Project structure

- `app/` — App Router pages, layout, and metadata files
- `components/` — showroom UI sections and modals
- `lib/site.ts` — single source of truth for URLs, title, description, and author attribution
- `public/images/` — logos and product screenshots

## SEO and sharing

- `app/layout.tsx` — global metadata, canonical URL, Open Graph, Twitter cards, and `SoftwareApplication` JSON-LD with author attribution
- `app/sitemap.ts` — static + dynamic sitemap pattern
- `app/robots.ts` — crawl rules and sitemap reference
- `app/opengraph-image.tsx` — generated 1200×630 branded social card
- `app/icon.svg` and `app/apple-icon.svg` — favicon and Apple touch icon

After deployment, submit `https://nuskha.hmsaeed.com/sitemap.xml` in Google Search Console and validate previews with social sharing debuggers.

## Deployment

Deployed on Vercel at `https://nuskha.hmsaeed.com`. Keep `lib/site.ts` in sync if the production domain changes.
