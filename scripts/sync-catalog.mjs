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
