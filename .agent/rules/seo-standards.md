# MyHealthUnBox SEO & Publishing Rule (Always Enforce)

Read and apply `SEO_STANDARDS.md` before finishing any new or updated page, blog review, or subdomain landing page.
- For every new product requested by the user, build both the dedicated product page (`/<slug>/index.html`) and the 3,500–4,000 word U.S. + Bing SEO blog review (`/blog/<slug>-review/index.html`) with original official product photos, visual 3-tier bundle price table with package images, high CTA density, and bottom `#more-reviews` catalog.
- Always include `"pu"` (the dedicated product page or subdomain URL) on entries in `blog/posts.js` and render both `Read review ->` and `View Page ->` / `View Product Page ->` buttons across `index.html`, `blog/index.html`, and `#more-reviews`.
- Verify all pages pass `node scripts/seo-audit.mjs` and `node --test tests/*.test.mjs` (including `tests/seo.test.mjs` and `tests/routing.test.mjs`).
- Ensure IndexNow key, `sitemap.xml`, `robots.txt`, `llms.txt`, `products.js` / `admin/data/products.json` (via `node scripts/sync-catalog.mjs`), `scripts/seo-audit.mjs`, and `proxy.js` stay synchronized so every subdomain automatically links in the homepage Supplement Catalog (`#products`).
- After every production deploy:
  1. Run `node scripts/sync-catalog.mjs` before commit/build so `products.js`, `admin/data/products.json`, and `index.html` (`CAP` + cache-busted script tags) stay synced automatically with every subdomain in `proxy.js`.
  2. Run `node scripts/indexnow.mjs` right after production deploy and submit any new `sitemap.xml` / subdomain properties in Google Search Console & Bing Webmaster Tools (when authenticated in browser).
