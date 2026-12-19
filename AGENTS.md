# Repository Instructions for MyHealthUnBox

Whenever creating or editing any landing page, subdomain, product page, or blog review in this repository:
1. Automatically apply every rule in `SEO_STANDARDS.md` (Google & Bing U.S. exact-keyword-match On-Page SEO, Technical SEO, Schema.org, Core Web Vitals image attributes, `rel="sponsored nofollow noopener noreferrer"` on affiliate links, Google/Bing verification tags, IndexNow, `sitemap.xml`, and `llms.txt`) without waiting for the user to ask.
2. When creating a new isolated subdomain landing page (e.g., `joint-genesis`, `pineal-guardianx`, `gluco6`, `visiflora`, `protoflow`, `ikaria-juice`), register it in `SUBDOMAINS` in `proxy.js`, update `vercel.json` `proxy.matcher`, `tests/routing.test.mjs`, and `llms.txt`, run `node scripts/sync-catalog.mjs` so it is automatically linked in the homepage Supplement Catalog (`products.js` and `admin/data/products.json`), and keep `myhealthunbox.com` unaffected.
3. Run `node --test tests/*.test.mjs` and `node scripts/build.mjs` before committing/deploying; after deployment, run `node scripts/indexnow.mjs` to notify Bing/IndexNow.
