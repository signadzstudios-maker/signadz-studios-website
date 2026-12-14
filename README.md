# SignAdz Studios website

Live at https://signadzstudios.com. Every push to `main` deploys automatically on Vercel.

Static site built with Astro. Animation: GSAP + ScrollTrigger, Lenis smooth scroll, Three.js (hero object, lazy-loaded).

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The output goes to `dist/`.

## Deploy (Vercel)

Import this repository in Vercel. `vercel.json` sets the framework (Astro), build command, output folder, clean URLs and redirects for old blog URLs. Every push to `main` deploys automatically.

## Contact form

Set these environment variables at build time so enquiries arrive by email (for example with Web3Forms):

- `PUBLIC_FORM_ENDPOINT`, e.g. `https://api.web3forms.com/submit`
- `PUBLIC_FORM_ACCESS_KEY`, your form service key

Without them, the form opens WhatsApp with the enquiry prefilled, so no lead is lost.

## Where things live

| What | File |
| --- | --- |
| Business details, case studies, nav | `src/data/site.js` |
| Service pages | `src/data/services.json` |
| Blog posts | `src/data/posts.js` |
| Colours, type, all styles | `src/styles/global.css` |
| Animations (loader, reveals, parallax, tilt, magnetic, cursor) | `src/scripts/motion.js` |
| 3D hero object | `src/scripts/hero3d.js` |
| Page layout, SEO tags, schema | `src/layouts/Base.astro` |

## Animation hooks

Add these attributes to any element:

- `data-reveal="fade" | "stagger" | "mask"`: entrance on scroll
- `data-split` with `<span class="ln"><span>…</span></span>` lines: masked line reveal for headings
- `class="pixel-wrap"`: pixel dissolve reveal for images
- `data-speed="0.2"`: parallax (negative moves the other way)
- `data-tilt` (optional max degrees): 3D tilt on hover
- `data-magnetic`: magnetic button
- `data-count="340" data-suffix="%"`: counter
- `data-cursor="View"`: cursor label on hover

All motion is turned off for visitors who prefer reduced motion. The logo loader shows once per browser session.

## Old URLs

Service and case-study URLs match the old site. The old placeholder blog posts are redirected to the new articles in `vercel.json`.
