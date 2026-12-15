# MyHealthUnBox U.S. SEO Standards (Google & Bing)

Every new landing page, subdomain, product page, or blog review MUST satisfy all On-Page, Technical, and Off-Page requirements below automatically without needing repeated instructions.

## 1. On-Page SEO (Exact-Keyword-Match U.S. Ranking)
1. **Title Tag (`<title>`)**:
   - **50–62 rendered characters** (max **65** rendered characters) so neither Google nor Bing truncates the SERP headline.
   - **Exact product keyword first** (e.g., `Audifort™ Review 2026 (USA): Ingredients, Price & Guide`).
2. **Meta Description (`<meta name="description">`)**:
   - **135–158 rendered characters** (max **160**).
   - Include exact target keyword in the first sentence, key ingredients/benefit, pricing/guarantee signal, and clear U.S. buyer hook.
3. **Bing + Google U.S. Regional & Keyword Signals**:
   - `<html lang="en-US">`
   - `<meta http-equiv="content-language" content="en-US">`
   - `<meta name="geo.region" content="US">`
   - `<meta name="keywords" content="...">` (5–8 exact-match & long-tail buyer terms; clean, non-stuffed)
   - `<link rel="alternate" hreflang="en-US" href="...">` and `<link rel="alternate" hreflang="x-default" href="...">`
   - `<meta property="og:locale" content="en_US">` + complete `og:type`, `og:title`, `og:description`, `og:url`, `og:image`, `og:site_name`, and `twitter:card` (`summary_large_image`).
4. **Heading Hierarchy & Keyword Placement**:
   - **Exactly 1 `<h1>`** per page containing the exact product keyword.
   - Strict heading nesting (`H1 -> H2 -> H3`); never skip heading levels (no `H2 -> H4`).
   - Place the exact product keyword naturally in the **first 100 words**, key `<h2>` headings, image `alt` text, and target **1.0%–2.0%** keyword density (never over-stuff >2.5%).
5. **Images & Core Web Vitals**:
   - Every `<img>` MUST have descriptive `alt` text, explicit `width` and `height` attributes (prevent CLS), and verified existing file paths.
   - Hero image uses `fetchpriority="high"`; below-the-fold images use `loading="lazy" decoding="async"`.
6. **Affiliate Link & YMYL/E-E-A-T Compliance**:
   - Every affiliate/outbound purchase link MUST use `target="_blank" rel="sponsored nofollow noopener noreferrer"`.
   - Every supplement page MUST separate manufacturer claims from published research, show FDA DSHEA & medical disclaimers, link to `affiliate-disclosure`, `medical-disclaimer`, `privacy-policy`, and `terms-and-conditions`, and cite authoritative references (NIH ODS / PubMed / FDA) where relevant.

## 2. Technical SEO
1. **Verification Meta Tags** (on every indexable page and subdomain):
   - `<meta name="google-site-verification" content="qBXmLiLXv8-A5f5hbgouGC6WBsLuP1f0eAFKcCSyJIY" />`
   - `<meta name="msvalidate.01" content="6D6A891F887D53DB68F32560903CAC0C" />`
2. **Robots & Canonical**:
   - `<link rel="canonical" href="https://...">` exact self-referencing HTTPS URL with trailing slash.
   - `<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">`
3. **Structured Data (`application/ld+json`)**:
   - Valid JSON-LD on every page (`WebPage` / `Article` / `CollectionPage`, `Product` with USD `Offer`/`AggregateOffer`, `MerchantReturnPolicy`, `OfferShippingDetails`, `BreadcrumbList`, and `FAQPage` matching visible FAQs).
4. **Subdomain Isolation & Duplicate Prevention**:
   - Isolated landing-page subdomains MUST be registered in `proxy.js` (`SUBDOMAINS`), `vercel.json` (`proxy.matcher`), and `tests/routing.test.mjs`.
   - Each subdomain serves its own `/robots.txt`, `/sitemap.xml`, and IndexNow verification key file, and returns `404` for unrelated main-domain routes; the main domain returns `404` for subdomain folders.
   - Pre-launch subdomains without landing pages redirect temporarily (`302` + `X-Robots-Tag: noindex`) so they never duplicate the homepage; `*.vercel.app` carries `X-Robots-Tag: noindex, nofollow`.
5. **IndexNow & Sitemaps**:
   - IndexNow key `e8b4c9a1f2d74a8b9c3e5f1a2b4d6e80` is hosted at `/e8b4c9a1f2d74a8b9c3e5f1a2b4d6e80.txt` on the main domain and all subdomains.
   - Update `sitemap.xml` and `llms.txt` whenever adding a page/blog/subdomain, and run `node scripts/indexnow.mjs` after deployment.

## 3. Verification Gate
Run `node --test tests/*.test.mjs` and `node scripts/build.mjs` before every commit and deployment.
