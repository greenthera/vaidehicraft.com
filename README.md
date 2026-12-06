# Vaidehi Craft

React, Next.js App Router, TypeScript and Tailwind CSS. The application serves its own collection, product, quote and contact routes using local assets. No runtime request depends on the previous website.

## Development and production preview

```sh
npm install
npm run dev
```

Development compiles routes on demand. To review the optimized production build:

```sh
npm run build
npm run start
```

Open the local URL yourself. Automated browser testing remains disabled at the user's request.

## Checks

```sh
npm run lint
npm run check
npm run verify:catalog
node scripts/verify-site-origin.mjs
npm run build
```

With a local production server running, `node scripts/verify-site-http.mjs` checks all page destinations, collection/detail/form links, one shared header, metadata, prefills, redirects and strict 404s over HTTP. Set `CHECK_SITE_ORIGIN` only when the build uses that configured origin, to additionally verify canonicals, robots and sitemap coverage.

## Asset locations

- `public/images/`: all images, product photos, posters, logos, icons and app icon.
- `public/media/`: videos only.
- `public/fonts/`: local font files.

The former `src/assest/` directory has been removed. Its 14 original files were moved or deduplicated against byte-identical canonical copies. `docs/uploaded-asset-migration.json` records each original path, current path and SHA-256 hash. Every original file's contents are preserved.

## Catalog and URLs

- `src/data/products.json`: 106 product/design/finish/presentation entries with stable paths and local images.
- `src/data/product-index.json`: compact client-side product selector data for quote forms.
- `src/data/collection-layouts.json`: all 106 reference cards, retaining repeated names as clearly named variants with unique destinations.
- `src/data/legacy-redirects.json`: one-hop local redirects from old paths.

Fresh reference coverage is recorded in `docs/reference-coverage-audit.json`: 30 chairs, 17 sofas, 32 swings and 27 tables, with no missing/extra card-image occurrences. `scripts/audit-reference-coverage.py` compares newly downloaded public collection HTML with the local inventory. It is an offline audit tool, not a runtime dependency.

Missing reference specifications are not fabricated. Inquiry forms save through the Google Form and its linked Sheet, open a personalized WhatsApp message in a new tab, and show `/thank-you` in the website tab. The form and field IDs are in `src/lib/enquiry.ts`.

## Navigation and scrolling

The header is mounted once in the root layout. Menu navigation warms the destination while closing the sidebar, then starts the route transition. Product links prefetch on pointer/focus/touch intent rather than for every card entering the viewport. Route changes reset to the top once before paint; in-page anchor links can scroll smoothly. Reduced-motion preferences are respected.

Fixed-header backdrop blur is removed; header state only updates at its scroll threshold. Product-gallery updates are animation-frame batched. Videos autoplay muted and loop continuously without overlays or playback controls, as requested. The app no longer pauses videos based on scrolling, tab visibility, reduced motion or data-saver settings. Browser autoplay and background playback policies can still affect playback.

These are code-level optimizations, not measured FPS/Core Web Vitals results. Browser smoothness still needs user review.

## Deployment and migration

Production defaults to `https://vaidehicraft.com` on every host. Local development and recognised deployment previews remain noindex. Override `NEXT_PUBLIC_SITE_URL` (or server-only `SITE_URL`) only for a deliberate future domain change. The default Pages build uses the domain root, without the old `/vaidehicraft.com` prefix. Code changes do not publish the site or update DNS.

See [URL rules](docs/urls-and-migration.md), [responsive review](docs/responsive-and-seo-review.md) and [design QA](design-qa.md). The optional offline catalog regeneration sequence is:

```sh
python3 scripts/build-catalog.py
python3 scripts/prepare-collection-layouts.py
python3 scripts/finalize-catalog-variants.py
```

Catalog regeneration requires retained migration inputs; ordinary builds and page requests do not fetch the reference website.

## Repository cleanup

Unused starter graphics, superseded social icons, three unreferenced collection downloads, and completed one-time download/consolidation scripts have been removed. Supplied original uploads remain preserved, including the original video-poster image. Historical asset manifests retain provenance for earlier downloads; they are not the runtime image inventory. Catalog regeneration, reference coverage auditing, and verification scripts remain available.

## Image and delivery optimization

Header search and its shared product-index payload have been removed. Quote forms retain their product selector. Product cards advertise their actual responsive widths to the image optimizer. Images, fonts and videos have a one-hour browser cache policy; fingerprinted Next.js assets retain the framework's immutable caching.

Run `node scripts/optimize-images.mjs` to check all local images and recompress smaller candidates while preserving dimensions. It retains uploaded originals, existing efficient AVIF/vector images, and rejects lossy candidates below a 36 dB PSNR comparison against the current file. A hash manifest prevents repeated lossy recompression. Results and byte savings are in `docs/image-optimization.json`. Sharp is supplied by Next.js. This is file-size and delivery optimization, not a measured Core Web Vitals claim.

Development and production build scripts also generate responsive product photos at 320, 640 and 960 pixels for static hosting. Browsers select the appropriate size for cards and galleries; full-screen zoom retains the original. Generated copies in `public/images/products/responsive/` are ignored by Git and rebuilt from the originals when needed. No image service is required on GitHub Pages.

## SEO metadata

`src/data/page-metadata.json` preserves the original website's home, collection and contact titles/descriptions and OG/Twitter wording, checked on 2026-11-04. The longer home description is deliberately retained verbatim. Product and quote titles stay distinct for SEO; useful descriptions remain where the original site had none. Images are local and all canonical/sitemap paths use our clean routes.

Organization/WebSite identities are linked, with breadcrumbs, collection ItemList, Product and ContactPage JSON-LD where applicable. No prices, ratings or store addresses are fabricated. One shared origin resolver supplies canonicals, OG/Twitter, schema, robots and sitemap using `https://vaidehicraft.com`, regardless of the hosting platform's generated domain. Production becomes indexable automatically and generates the canonical sitemap. Recognised preview/development builds stay noindex, omit canonicals and serve a blocking robots file with an empty sitemap, even if a production URL override is inherited. Quote forms stay noindex in production.

The official domain is intentionally stable across hosting changes. An explicit `NEXT_PUBLIC_SITE_URL` or `SITE_URL` override takes precedence and must be removed or updated if it still points at staging. Pages builds use `PAGES_ORIGIN` and `PAGES_BASE_PATH`, defaulting to `https://vaidehicraft.com` and an empty base path. Rebuild after changing these values. Robots and sitemap are generated at `/robots.txt` and `/sitemap.xml`; inquiry and thank-you pages stay outside the sitemap.


## GitHub Pages

Run `npm run deploy` to build and verify a static HTML export, then publish it to the `gh-pages` branch of `greenthera/vaidehicraft.com`. Run `npm run build:pages` to export without publishing. The export includes `CNAME` containing `vaidehicraft.com`, so deployments preserve the custom domain. Existing `npm run build` and server hosting remain supported.

GitHub Pages cannot run server endpoints, so its forms post directly from the browser to the Google Form. See [GitHub Pages deployment](docs/github-pages.md) for paths, forms, custom-domain settings and hosting limitations.

## Event collection access

The invitation at `/events/infinity-4/invite/`, the product listing at `/events/infinity-4/products/` and its product pages share one password screen; unlocking any of them unlocks all. The insights pages are public. The password is set in `src/lib/event-product-access.ts`. A correct password saves an access flag (not the password) in browser storage, and a small inline check in `src/components/event-access-layout.tsx` reads it before the page is painted, so returning visitors go straight to the collection with no password-screen flash.

This is a convenience gate for the static site, not real security: the product content is still in the exported HTML, and anyone can read it with browser tools.
