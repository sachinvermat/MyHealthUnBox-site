import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { auditPage, collectHtmlPages, INDEXNOW_KEY } from '../scripts/seo-audit.mjs';
import { SUBDOMAINS } from '../proxy.js';
import { syncCatalog } from '../scripts/sync-catalog.mjs';

test('IndexNow verification key file exists at root', () => {
  assert.equal(fs.existsSync(`${INDEXNOW_KEY}.txt`), true);
  assert.equal(fs.readFileSync(`${INDEXNOW_KEY}.txt`, 'utf8').trim(), INDEXNOW_KEY);
});

test('all indexable HTML pages pass Google & Bing US SEO standards', () => {
  const pages = collectHtmlPages();
  assert.ok(pages.length >= 20, `Expected at least 20 pages, found ${pages.length}`);
  const failures = [];
  for (const page of pages) {
    const res = auditPage(page);
    if (res.errors.length) {
      failures.push(`${page}:\n  ${res.errors.join('\n  ')}`);
    }
  }
  assert.equal(failures.length, 0, `SEO audit failures:\n${failures.join('\n')}`);
});

test('sitemap.xml, sitemap/index.html, index.html, and llms.txt stay synchronized with live pages and subdomains', () => {
  const sitemap = fs.readFileSync('sitemap.xml', 'utf8');
  const htmlSitemap = fs.readFileSync('sitemap/index.html', 'utf8');
  const homeHtml = fs.readFileSync('index.html', 'utf8');
  const llms = fs.readFileSync('llms.txt', 'utf8');
  for (const host of Object.keys(SUBDOMAINS)) {
    assert.ok(llms.includes(`https://${host}/`), `llms.txt missing ${host}`);
    assert.ok(homeHtml.includes(`https://${host}/`), `index.html SSR directory missing ${host}`);
    assert.ok(htmlSitemap.includes(`https://${host}/`), `sitemap/index.html missing ${host}`);
  }
  for (const sub of [
    'audifort.myhealthunbox.com',
    'kerassentials.myhealthunbox.com',
    'phytomem-one.myhealthunbox.com',
    'joint-genesis.myhealthunbox.com',
    'pineal-guardianx.myhealthunbox.com',
    'gluco6.myhealthunbox.com',
    'visiflora.myhealthunbox.com',
  ]) {
    assert.equal(sitemap.includes(`https://myhealthunbox.com/${sub.split('.')[0]}/`), false, `sitemap.xml must not include isolated subdomain ${sub} under main domain`);
  }
  const blogDirs = fs.readdirSync('blog', { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
  for (const slug of blogDirs) {
    assert.ok(sitemap.includes(`https://myhealthunbox.com/blog/${slug}/`), `sitemap.xml missing /blog/${slug}/`);
    assert.ok(homeHtml.includes(`/blog/${slug}/`), `index.html SSR archive missing /blog/${slug}/`);
    assert.ok(htmlSitemap.includes(`/blog/${slug}/`), `sitemap/index.html missing /blog/${slug}/`);
  }
});

test('all subdomains in proxy.js are synced into Supplement Catalog (products.js & admin/data/products.json)', () => {
  const adminProducts = JSON.parse(fs.readFileSync('admin/data/products.json', 'utf8'));
  const productsJs = fs.readFileSync('products.js', 'utf8');
  const match = productsJs.match(/var P=(\[[\s\S]*?\]);/);
  assert.ok(match, 'products.js must define var P=[...]');
  const publicProducts = JSON.parse(match[1]);

  for (const host of Object.keys(SUBDOMAINS)) {
    const url = `https://${host}/`;
    const adminEntry = adminProducts.find((p) => String(p.o || '').toLowerCase() === url);
    assert.ok(adminEntry, `admin/data/products.json missing subdomain ${url}`);
    const publicEntry = publicProducts.find((p) => String(p.o || '').toLowerCase() === url);
    assert.ok(publicEntry, `products.js missing subdomain ${url}`);
    assert.ok(publicEntry.img && fs.existsSync(publicEntry.img), `Missing image ${publicEntry.img} for ${url}`);
    assert.ok(publicEntry.t && publicEntry.t.length > 20, `Missing description for ${url}`);
  }
});

test('syncCatalog works without admin directory (Vercel build environment)', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mhu-sync-'));
  try {
    fs.copyFileSync('products.js', path.join(tmpDir, 'products.js'));
    const res = syncCatalog({ rootDir: tmpDir, writeRepo: false });
    assert.equal(res.products.length, Object.keys(SUBDOMAINS).length);
    assert.ok(res.productsJs.includes('https://ikaria-juice.myhealthunbox.com/'));
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
