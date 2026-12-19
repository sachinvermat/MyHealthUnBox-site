import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { auditPage, collectHtmlPages, INDEXNOW_KEY } from '../scripts/seo-audit.mjs';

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

test('sitemap.xml and llms.txt stay synchronized with live pages and subdomains', () => {
  const sitemap = fs.readFileSync('sitemap.xml', 'utf8');
  const llms = fs.readFileSync('llms.txt', 'utf8');
  for (const sub of [
    'audifort.myhealthunbox.com',
    'kerassentials.myhealthunbox.com',
    'phytomem-one.myhealthunbox.com',
    'joint-genesis.myhealthunbox.com',
    'pineal-guardianx.myhealthunbox.com',
    'gluco6.myhealthunbox.com',
    'visiflora.myhealthunbox.com',
  ]) {
    assert.ok(llms.includes(`https://${sub}/`), `llms.txt missing ${sub}`);
    assert.equal(sitemap.includes(`https://myhealthunbox.com/${sub.split('.')[0]}/`), false, `sitemap.xml must not include isolated subdomain ${sub} under main domain`);
  }
  for (const sub of [
    'protoflow.myhealthunbox.com',
    'prodentim.myhealthunbox.com',
    'neura.myhealthunbox.com',
    'titanflow.myhealthunbox.com',
    'metabo-drops.myhealthunbox.com',
    'neuroprime.myhealthunbox.com',
    'javaburn.myhealthunbox.com',
    'cholibrium.myhealthunbox.com',
    'igenics.myhealthunbox.com',
    'finessa.myhealthunbox.com',
    'ikaria-juice.myhealthunbox.com',
  ]) {
    assert.ok(llms.includes(`https://${sub}/`), `llms.txt missing ${sub}`);
  }
  const blogDirs = fs.readdirSync('blog', { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
  for (const slug of blogDirs) {
    assert.ok(sitemap.includes(`https://myhealthunbox.com/blog/${slug}/`), `sitemap.xml missing /blog/${slug}/`);
  }
});
