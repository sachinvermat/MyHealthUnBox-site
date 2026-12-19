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

export function syncCatalog({ rootDir = process.cwd(), writeRepo = true } = {}) {
  const categoriesPath = path.join(rootDir, 'admin', 'data', 'categories.json');
  const productsPath = path.join(rootDir, 'admin', 'data', 'products.json');
  const barPath = path.join(rootDir, 'admin', 'data', 'bar.json');
  const rootProductsJsPath = path.join(rootDir, 'products.js');

  const categories = JSON.parse(fs.readFileSync(categoriesPath, 'utf8'));
  const existingProducts = JSON.parse(fs.readFileSync(productsPath, 'utf8'));
  const bar = fs.existsSync(barPath) ? JSON.parse(fs.readFileSync(barPath, 'utf8')) : null;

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
    const nextJson = `${JSON.stringify(syncedProducts, null, 1)}\n`;
    const prevJson = fs.existsSync(productsPath) ? fs.readFileSync(productsPath, 'utf8') : '';
    if (nextJson !== prevJson) {
      fs.writeFileSync(productsPath, nextJson, 'utf8');
    }
    const prevJs = fs.existsSync(rootProductsJsPath) ? fs.readFileSync(rootProductsJsPath, 'utf8') : '';
    if (productsJs !== prevJs) {
      fs.writeFileSync(rootProductsJsPath, productsJs, 'utf8');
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
