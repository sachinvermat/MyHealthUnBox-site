# MyHealthUnBox SEO Rule (Always Enforce)

Read and apply `SEO_STANDARDS.md` before finishing any new or updated page, blog review, or subdomain landing page.
- Verify all pages pass `node --test tests/*.test.mjs` (including `tests/seo.test.mjs` and `tests/routing.test.mjs`).
- Ensure IndexNow key, `sitemap.xml`, `robots.txt`, `llms.txt`, and `proxy.js` stay synchronized.
- After production deploy, ping Bing/IndexNow using `node scripts/indexnow.mjs`.
