import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { SUBDOMAINS } from '../proxy.js';
import { buildProductsJs } from '../api/admin.js';

function decodeHtmlEntities(str) {
  return String(str || '')
    .replace(/&amp;/g, '&')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function titleFromSlug(slug) {
  return String(slug || '')
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function extractFallbackMetadata(rootDir, host, entry, categories) {
  const relHtml = String(entry.rewritePath || '').replace(/^\/+/, '');
  const htmlPath = path.join(rootDir, relHtml);
  let name = entry.catalog?.name || '';
  let summary = entry.catalog?.summary || '';
  let category = entry.catalog?.category || '';

  if (fs.existsSync(htmlPath)) {
    const html = fs.readFileSync(htmlPath, 'utf8');
    if (!name) {
      const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
      const rawH1 = decodeHtmlEntities(h1Match ? h1Match[1].replace(/<[^>]+>/g, '') : '');
      name = rawH1.split(/[:—–-]/)[0].replace(/™|®/g, '').trim() || titleFromSlug(entry.slug);
    }
    if (!summary) {
      const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']+)["']/i);
      summary = decodeHtmlEntities(descMatch ? descMatch[1] : '');
    }
  }

  if (!name) name = titleFromSlug(entry.slug);
  if (!category || !categories.includes(category)) {
    category = categories.includes('General Wellness') ? 'General Wellness' : categories[0];
  }
  if (!summary) {
    summary = `${name} independent U.S. consumer guide, ingredient review, pricing, and refund policy details.`;
  }

  let img = '';
  try {
    const parsedImg = new URL(entry.sitemapImage);
    const relImg = parsedImg.pathname.replace(/^\/+/, '');
    if (fs.existsSync(path.join(rootDir, relImg))) {
      img = relImg;
    }
  } catch {
    img = '';
  }

  return { name, category, summary, img };
}

function parseProductsJs(rootProductsJsPath) {
  const src = fs.readFileSync(rootProductsJsPath, 'utf8');
  const catsMatch = src.match(/var\s+CATS_X\s*=\s*(\[[\s\S]*?\]);/);
  const prodMatch = src.match(/var\s+P\s*=\s*(\[[\s\S]*?\]);/);
  const barMatch = src.match(/var\s+BAR\s*=\s*(\{[\s\S]*?\}|null);/);
  return {
    categories: catsMatch ? JSON.parse(catsMatch[1]) : [],
    products: prodMatch ? JSON.parse(prodMatch[1]) : [],
    bar: barMatch ? JSON.parse(barMatch[1]) : null,
  };
}

function buildSyncedFormatsMap() {
  const formats = {};
  for (const entry of Object.values(SUBDOMAINS)) {
    if (entry.catalog?.name && entry.catalog?.format) {
      formats[entry.catalog.name] = entry.catalog.format;
    }
  }
  return formats;
}

function escAttr(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildSsrPgridHtml(productsJsContent) {
  const m = String(productsJsContent || '').match(/var\s+P\s*=\s*(\[[\s\S]*?\]);/);
  if (!m) return '';
  try {
    const prods = JSON.parse(m[1]).sort((a, b) => String(a.n || '').localeCompare(String(b.n || '')));
    return prods
      .slice(0, 12)
      .map((p) => {
        const link = escAttr(p.a || p.o || '#');
        const imgHtml = p.img
          ? `<img loading="lazy" decoding="async" width="320" height="170" src="${escAttr(p.img)}" alt="${escAttr(p.n)} supplement product image">`
          : '<span style="color:#78837B;font-size:13px">Product image</span>';
        const descHtml = p.t ? `<p class="desc">${escAttr(p.t)}</p>` : '';
        return `<article class="prod"><div class="img has">${imgHtml}</div><div class="b"><div class="tag">${escAttr(p.c)}</div><h3>${escAttr(p.n)}</h3>${descHtml}<div class="pr-foot"><span class="rate"><i style="color:#C5D0C9">☆☆☆☆☆</i> Official Guide</span><a class="vbtn" href="${link}" target="_blank" rel="sponsored nofollow noopener noreferrer">Visit &rarr;</a></div></div></article>`;
      })
      .join('');
  } catch {
    return '';
  }
}

function buildSsrPlistHtml(postsJsContent) {
  const m = String(postsJsContent || '').match(/var\s+POSTS\s*=\s*(\[[\s\S]*?\]);/);
  if (!m) return '';
  try {
    const posts = JSON.parse(m[1]);
    return posts
      .slice(0, 12)
      .map((p) => {
        const pg = p.pu ? `<a class="bp-btn alt" href="${escAttr(p.pu)}">View Page &rarr;</a>` : '';
        return `<div class="bp"><a class="bi" href="${escAttr(p.u)}"><img loading="lazy" decoding="async" width="300" height="170" src="${escAttr(p.img)}" alt="${escAttr(p.t)}"></a><div class="bb"><small>${escAttr(p.c)} &middot; ${escAttr(p.rt || '')}</small><h3><a href="${escAttr(p.u)}">${escAttr(p.t)}</a></h3><p>${escAttr(p.ex || '')}</p><div class="bp-acts"><a class="bp-btn" href="${escAttr(p.u)}">Read review &rarr;</a>${pg}</div></div></div>`;
      })
      .join('');
  } catch {
    return '';
  }
}

function buildSsrAllReviewsHtml(postsJsContent) {
  const m = String(postsJsContent || '').match(/var\s+POSTS\s*=\s*(\[[\s\S]*?\]);/);
  if (!m) return '';
  try {
    const posts = JSON.parse(m[1]);
    if (!posts.length) return '';
    const links = posts
      .map((p) => `<li><a href="${escAttr(p.u)}">${escAttr(p.t)}</a><span>${escAttr(p.c || '')}</span></li>`)
      .join('');
    return `<div class="all-rev"><h3>Complete Supplement Review Archive (${posts.length})</h3><ul class="arc-grid">${links}</ul></div>`;
  } catch {
    return '';
  }
}

function buildSsrAllSubdomainsHtml(productsJsContent) {
  const m = String(productsJsContent || '').match(/var\s+P\s*=\s*(\[[\s\S]*?\]);/);
  if (!m) return '';
  try {
    const prods = JSON.parse(m[1]).sort((a, b) => String(a.n || '').localeCompare(String(b.n || '')));
    if (!prods.length) return '';
    const links = prods
      .map((p) => {
        const href = escAttr(p.o || p.a || '#');
        return `<li><a href="${href}">${escAttr(p.n)} Official Guide</a><span>${escAttr(p.c || 'Supplement')}</span></li>`;
      })
      .join('');
    return `<div class="all-rev sub-arc"><h3>All Official Subdomain Supplement Guides (${prods.length})</h3><ul class="arc-grid">${links}</ul></div>`;
  } catch {
    return '';
  }
}

export function buildHtmlSitemapHtml({ productsJsContent = '', postsJsContent = '', sitemapXmlContent = '' } = {}) {
  const prodsMatch = String(productsJsContent || '').match(/var\s+P\s*=\s*(\[[\s\S]*?\]);/);
  const postsMatch = String(postsJsContent || '').match(/var\s+POSTS\s*=\s*(\[[\s\S]*?\]);/);
  const prods = prodsMatch ? JSON.parse(prodsMatch[1]).sort((a, b) => String(a.n || '').localeCompare(String(b.n || ''))) : [];
  const posts = postsMatch ? JSON.parse(postsMatch[1]) : [];
  const allLocs = [...String(sitemapXmlContent || '').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  const productPages = allLocs.filter((u) => {
    const rel = u.replace('https://myhealthunbox.com', '');
    return (
      rel !== '/' &&
      rel !== '/blog/' &&
      rel !== '/sitemap/' &&
      !rel.startsWith('/blog/') &&
      !['/about/', '/editorial-policy/', '/contact/', '/privacy-policy/', '/terms-and-conditions/', '/affiliate-disclosure/', '/medical-disclaimer/'].includes(rel)
    );
  });

  const groupedPosts = new Map();
  for (const p of posts) {
    const cat = p.c || 'Supplement Reviews';
    if (!groupedPosts.has(cat)) groupedPosts.set(cat, []);
    groupedPosts.get(cat).push(p);
  }
  const categorySectionsHtml = [...groupedPosts.entries()]
    .map(([cat, list]) => {
      const items = list
        .map((p) => `<li><a href="${escAttr(p.u)}">${escAttr(p.t)}</a> <small>(${escAttr(p.d || '2026')})</small></li>`)
        .join('');
      return `<section class="cat-blk"><h3>${escAttr(cat)} (${list.length})</h3><ul>${items}</ul></section>`;
    })
    .join('');

  const groupedSubs = new Map();
  for (const p of prods) {
    const cat = p.c || 'Dietary Supplements';
    if (!groupedSubs.has(cat)) groupedSubs.set(cat, []);
    groupedSubs.get(cat).push(p);
  }
  const subSectionsHtml = [...groupedSubs.entries()]
    .map(([cat, list]) => {
      const items = list
        .map((p) => `<li><a href="${escAttr(p.o || '#')}">${escAttr(p.n)} Official Guide</a></li>`)
        .join('');
      return `<section class="cat-blk"><h3>${escAttr(cat)} (${list.length})</h3><ul>${items}</ul></section>`;
    })
    .join('');

  const productLinksHtml = productPages
    .map((u) => {
      const rel = u.replace('https://myhealthunbox.com', '');
      const label = rel.replace(/^\/|\/$/g, '').replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
      return `<li><a href="${escAttr(rel)}">${escAttr(label)}</a></li>`;
    })
    .join('');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://myhealthunbox.com/sitemap/#webpage',
        url: 'https://myhealthunbox.com/sitemap/',
        name: 'HTML Sitemap & All Supplement Reviews | My Health UnBox',
        description: `Complete HTML sitemap indexing all ${prods.length} subdomain guides, ${posts.length} independent U.S. dietary supplement reviews, and editorial trust pages on My Health UnBox.`,
        inLanguage: 'en-US',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://myhealthunbox.com/' },
          { '@type': 'ListItem', position: 2, name: 'HTML Sitemap', item: 'https://myhealthunbox.com/sitemap/' },
        ],
      },
    ],
  };

  return `<!DOCTYPE html><html lang="en-US"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>HTML Sitemap &amp; All Supplement Reviews | My Health UnBox</title><meta name="description" content="Complete HTML sitemap for My Health UnBox indexing all ${prods.length} official subdomain supplement guides, ${posts.length} U.S. reviews, and editorial trust pages."><link rel="canonical" href="https://myhealthunbox.com/sitemap/"><meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1"><meta http-equiv="content-language" content="en-US"><meta name="geo.region" content="US"><meta name="keywords" content="My Health UnBox sitemap, supplement reviews index, dietary supplement directory USA"><meta name="google-site-verification" content="qBXmLiLXv8-A5f5hbgouGC6WBsLuP1f0eAFKcCSyJIY" /><meta name="msvalidate.01" content="6D6A891F887D53DB68F32560903CAC0C" /><link rel="icon" href="/favicon.ico" sizes="any"><link rel="alternate" hreflang="en-US" href="https://myhealthunbox.com/sitemap/"><link rel="alternate" hreflang="x-default" href="https://myhealthunbox.com/sitemap/"><meta property="og:type" content="website"><meta property="og:locale" content="en_US"><meta property="og:site_name" content="My Health UnBox"><meta property="og:title" content="HTML Sitemap &amp; All Supplement Reviews | My Health UnBox"><meta property="og:description" content="Complete HTML sitemap indexing all ${prods.length} subdomain supplement guides and ${posts.length} independent U.S. reviews on My Health UnBox."><meta property="og:url" content="https://myhealthunbox.com/sitemap/"><meta property="og:image" content="https://myhealthunbox.com/images/og-image.png"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="HTML Sitemap &amp; All Supplement Reviews | My Health UnBox"><meta name="twitter:description" content="Complete HTML sitemap indexing all ${prods.length} subdomain guides and ${posts.length} U.S. supplement reviews."><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>*{box-sizing:border-box}body{margin:0;font:16px/1.65 system-ui,Arial,sans-serif;color:#17231E;background:#F7F7F1}header{background:#1E6B47;padding:10px 20px;display:flex;justify-content:space-between;align-items:center}header a.lg{display:inline-block;background:#F7F7F1;border-radius:10px;padding:3px 10px}header img{height:48px;display:block}header nav a{color:#fff;margin-left:18px;text-decoration:none;font-weight:600;font-size:15px}main{max-width:1040px;margin:0 auto;padding:30px 20px 60px}h1{font:700 34px Georgia,serif;color:#1E6B47;margin:8px 0 10px}h2{font:700 24px Georgia,serif;color:#102C27;margin:32px 0 14px;border-bottom:2px solid #dfe5dc;padding-bottom:6px}h3{font:700 18px Georgia,serif;color:#1E6B47;margin:0 0 10px}.grid2{display:grid;grid-template-columns:repeat(2,1fr);gap:18px}@media(max-width:720px){.grid2{grid-template-columns:1fr}}.cat-blk{background:#fff;border:1px solid #dfe5dc;border-radius:14px;padding:16px 20px}ul{margin:0;padding-left:18px}li{margin:5px 0}a{color:#1E6B47;font-weight:600;text-decoration:none}a:hover{text-decoration:underline}small{color:#6b786f;font-weight:400}.pill-list{display:grid;grid-template-columns:repeat(3,1fr);gap:8px 18px;list-style:none;padding:16px 20px;background:#fff;border:1px solid #dfe5dc;border-radius:14px}@media(max-width:720px){.pill-list{grid-template-columns:repeat(2,1fr)}}@media(max-width:480px){.pill-list{grid-template-columns:1fr}}footer{background:#102C27;color:#cfd8d2;padding:22px 20px;font-size:14px;text-align:center}footer a{color:#D5B77A}</style></head><body><header><a class="lg" href="/"><img src="/images/logo.png" width="83" height="48" alt="My Health UnBox"></a><nav aria-label="Main"><a href="/">Home</a><a href="/blog/">Blog</a><a href="/editorial-policy/">Editorial Policy</a><a href="/#products">Catalog</a></nav></header><main><nav aria-label="Breadcrumb" style="font-size:14px"><a href="/">Home</a> / HTML Sitemap</nav><h1>HTML Sitemap &amp; Complete Review Directory</h1><p>Direct crawlable index of all ${prods.length} official subdomain guides, ${posts.length} U.S. dietary supplement reviews, ${productPages.length} product overview pages, and editorial trust pages on My Health UnBox. XML feed: <a href="/sitemap.xml">sitemap.xml</a>.</p><h2>Core &amp; Editorial Trust Pages</h2><ul class="pill-list"><li><a href="/">Home &amp; Catalog</a></li><li><a href="/blog/">Blog Reviews Index</a></li><li><a href="/about/">About Us</a></li><li><a href="/editorial-policy/">Editorial Policy</a></li><li><a href="/contact/">Contact Desk</a></li><li><a href="/privacy-policy/">Privacy Policy</a></li><li><a href="/terms-and-conditions/">Terms &amp; Conditions</a></li><li><a href="/affiliate-disclosure/">Affiliate Disclosure</a></li><li><a href="/medical-disclaimer/">Medical Disclaimer</a></li></ul><h2>All ${prods.length} Official Subdomain Guides by Category</h2><div class="grid2">${subSectionsHtml}</div><h2>All ${posts.length} Supplement Reviews by Category</h2><div class="grid2">${categorySectionsHtml}</div><h2>Product Overview Guides (${productPages.length})</h2><ul class="pill-list">${productLinksHtml}</ul></main><footer><a href="/about/">About Us</a> &middot; <a href="/editorial-policy/">Editorial Policy</a> &middot; <a href="/contact/">Contact</a> &middot; <a href="/privacy-policy/">Privacy Policy</a> &middot; <a href="/terms-and-conditions/">Terms &amp; Conditions</a> &middot; <a href="/affiliate-disclosure/">Affiliate Disclosure</a> &middot; <a href="/medical-disclaimer/">Medical Disclaimer</a> &middot; <a href="/sitemap/">HTML Sitemap</a><br>&copy; 2026 My Health UnBox</footer></body></html>\n`;
}

export function injectHomepageRuntimeUpdates(indexHtml, productsJsContent, postsJsContent) {
  const formats = buildSyncedFormatsMap();
  const prodHash = crypto.createHash('sha1').update(productsJsContent).digest('hex').slice(0, 8);
  const postsHash = postsJsContent
    ? crypto.createHash('sha1').update(postsJsContent).digest('hex').slice(0, 8)
    : prodHash;

  let updated = indexHtml
    .replace(/src="products\.js(?:\?v=[^"]*)?"/, `src="products.js?v=${prodHash}"`)
    .replace(/src="blog\/posts\.js(?:\?v=[^"]*)?"/, `src="blog/posts.js?v=${postsHash}"`);

  const ssrPgrid = buildSsrPgridHtml(productsJsContent);
  if (ssrPgrid && updated.includes('<!-- SSR:PGRID -->')) {
    updated = updated.replace(
      /<!-- SSR:PGRID -->[\s\S]*?<!-- \/SSR:PGRID -->/,
      () => `<!-- SSR:PGRID -->${ssrPgrid}<!-- /SSR:PGRID -->`
    );
  }

  const ssrPlist = buildSsrPlistHtml(postsJsContent);
  if (ssrPlist && updated.includes('<!-- SSR:PLIST -->')) {
    updated = updated.replace(
      /<!-- SSR:PLIST -->[\s\S]*?<!-- \/SSR:PLIST -->/,
      () => `<!-- SSR:PLIST -->${ssrPlist}<!-- /SSR:PLIST -->`
    );
  }

  const ssrAllReviews = buildSsrAllReviewsHtml(postsJsContent);
  if (ssrAllReviews && updated.includes('<!-- SSR:ALL_REVIEWS -->')) {
    updated = updated.replace(
      /<!-- SSR:ALL_REVIEWS -->[\s\S]*?<!-- \/SSR:ALL_REVIEWS -->/,
      () => `<!-- SSR:ALL_REVIEWS -->${ssrAllReviews}<!-- /SSR:ALL_REVIEWS -->`
    );
  }

  const ssrAllSubdomains = buildSsrAllSubdomainsHtml(productsJsContent);
  if (ssrAllSubdomains && updated.includes('<!-- SSR:ALL_SUBDOMAINS -->')) {
    updated = updated.replace(
      /<!-- SSR:ALL_SUBDOMAINS -->[\s\S]*?<!-- \/SSR:ALL_SUBDOMAINS -->/,
      () => `<!-- SSR:ALL_SUBDOMAINS -->${ssrAllSubdomains}<!-- /SSR:ALL_SUBDOMAINS -->`
    );
  }

  updated = updated.replace(/(var CAP=\{)([\s\S]*?)(\};)/, (full, prefix, inner, suffix) => {
    try {
      const capObj = JSON.parse(`{${inner}}`);
      for (const [name, fmt] of Object.entries(formats)) {
        if (!capObj[name]) capObj[name] = fmt;
      }
      return `${prefix}${JSON.stringify(capObj).slice(1, -1)}${suffix}`;
    } catch {
      return full;
    }
  });

  return updated;
}

export function syncCatalog({ rootDir = process.cwd(), writeRepo = true } = {}) {
  const categoriesPath = path.join(rootDir, 'admin', 'data', 'categories.json');
  const productsPath = path.join(rootDir, 'admin', 'data', 'products.json');
  const barPath = path.join(rootDir, 'admin', 'data', 'bar.json');
  const rootProductsJsPath = path.join(rootDir, 'products.js');

  const hasAdminData = fs.existsSync(categoriesPath) && fs.existsSync(productsPath);
  const fromJs = !hasAdminData && fs.existsSync(rootProductsJsPath)
    ? parseProductsJs(rootProductsJsPath)
    : null;

  const categories = hasAdminData
    ? JSON.parse(fs.readFileSync(categoriesPath, 'utf8'))
    : (fromJs?.categories || []);
  const existingProducts = hasAdminData
    ? JSON.parse(fs.readFileSync(productsPath, 'utf8'))
    : (fromJs?.products || []);
  const bar = fs.existsSync(barPath)
    ? JSON.parse(fs.readFileSync(barPath, 'utf8'))
    : (fromJs?.bar ?? null);

  const syncedProducts = existingProducts.map((p) => ({ ...p }));
  const added = [];
  let seq = 0;

  for (const [host, entry] of Object.entries(SUBDOMAINS)) {
    const subdomainUrl = `https://${host}/`;
    const match = syncedProducts.find(
      (p) => String(p.o || '').toLowerCase() === subdomainUrl.toLowerCase() || p.id === entry.slug
    );
    if (match) continue;

    const meta = extractFallbackMetadata(rootDir, host, entry, categories);
    const minuteOffset = String(seq++).padStart(2, '0');
    const record = {
      n: meta.name,
      c: meta.category,
      img: meta.img,
      o: subdomainUrl,
      a: '',
      r: null,
      rc: null,
      t: meta.summary,
      id: entry.slug,
      d: `${entry.lastmod || '2026-12-19'} 12:${minuteOffset}:00`,
    };
    syncedProducts.push(record);
    added.push(host);
  }

  const productsJs = buildProductsJs(categories, syncedProducts, bar);

  if (writeRepo) {
    if (hasAdminData) {
      const nextJson = `${JSON.stringify(syncedProducts, null, 1)}\n`;
      const prevJson = fs.existsSync(productsPath) ? fs.readFileSync(productsPath, 'utf8') : '';
      if (nextJson !== prevJson) {
        fs.writeFileSync(productsPath, nextJson, 'utf8');
      }
    }
    const prevJs = fs.existsSync(rootProductsJsPath) ? fs.readFileSync(rootProductsJsPath, 'utf8') : '';
    if (productsJs !== prevJs) {
      fs.writeFileSync(rootProductsJsPath, productsJs, 'utf8');
    }
    const indexPath = path.join(rootDir, 'index.html');
    const postsPath = path.join(rootDir, 'blog', 'posts.js');
    if (fs.existsSync(indexPath)) {
      const prevIndex = fs.readFileSync(indexPath, 'utf8');
      const postsJs = fs.existsSync(postsPath) ? fs.readFileSync(postsPath, 'utf8') : '';
      const nextIndex = injectHomepageRuntimeUpdates(prevIndex, productsJs, postsJs);
      if (nextIndex !== prevIndex) {
        fs.writeFileSync(indexPath, nextIndex, 'utf8');
      }
      const sitemapXmlPath = path.join(rootDir, 'sitemap.xml');
      const sitemapXmlContent = fs.existsSync(sitemapXmlPath) ? fs.readFileSync(sitemapXmlPath, 'utf8') : '';
      const sitemapHtml = buildHtmlSitemapHtml({ productsJsContent: productsJs, postsJsContent: postsJs, sitemapXmlContent });
      const sitemapDir = path.join(rootDir, 'sitemap');
      fs.mkdirSync(sitemapDir, { recursive: true });
      const sitemapHtmlPath = path.join(sitemapDir, 'index.html');
      const prevSitemapHtml = fs.existsSync(sitemapHtmlPath) ? fs.readFileSync(sitemapHtmlPath, 'utf8') : '';
      if (sitemapHtml !== prevSitemapHtml) {
        fs.writeFileSync(sitemapHtmlPath, sitemapHtml, 'utf8');
      }
    }
  }

  return { categories, products: syncedProducts, bar, productsJs, added };
}

const isDirectRun =
  process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isDirectRun) {
  const res = syncCatalog({ writeRepo: true });
  console.log(
    `Synced ${res.products.length} catalog products across ${Object.keys(SUBDOMAINS).length} subdomains (added: ${res.added.length}).`
  );
}
