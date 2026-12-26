import fs from 'node:fs';
import path from 'node:path';
import { buildHtmlSitemapHtml, injectHomepageRuntimeUpdates, syncCatalog } from './sync-catalog.mjs';

const root = process.cwd();
const outDir = path.join(root, '.vercel_dist');

const EXCLUDED_TOP_LEVEL = new Set([
  '.agent',
  '.git',
  '.gitignore',
  '.vercel',
  '.vercel_dist',
  '.vercelignore',
  'AGENTS.md',
  'SEO_STANDARDS.md',
  'admin',
  'admin-app',
  'api',
  'node_modules',
  'package.json',
  'package-lock.json',
  'proxy.js',
  'scripts',
  'tests',
  'vercel.json',
  'README.txt',
  'HOW-TO-UPDATE.txt',
]);

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
  if (EXCLUDED_TOP_LEVEL.has(entry.name)) continue;
  const src = path.join(root, entry.name);
  const dest = path.join(outDir, entry.name);
  fs.cpSync(src, dest, { recursive: true });
}

const adminOutDir = path.join(outDir, 'admin');
fs.mkdirSync(adminOutDir, { recursive: true });
fs.copyFileSync(
  path.join(root, 'admin-app', 'index.html'),
  path.join(adminOutDir, 'index.html')
);

const { productsJs } = syncCatalog({ rootDir: root, writeRepo: false });
fs.writeFileSync(path.join(outDir, 'products.js'), productsJs, 'utf8');

const postsPath = path.join(root, 'blog', 'posts.js');
const postsJs = fs.existsSync(postsPath) ? fs.readFileSync(postsPath, 'utf8') : '';
const indexOutPath = path.join(outDir, 'index.html');
const builtIndex = injectHomepageRuntimeUpdates(
  fs.readFileSync(indexOutPath, 'utf8'),
  productsJs,
  postsJs
);
fs.writeFileSync(indexOutPath, builtIndex, 'utf8');

const sitemapXmlPath = path.join(root, 'sitemap.xml');
if (fs.existsSync(sitemapXmlPath)) {
  const builtSitemapHtml = buildHtmlSitemapHtml({
    productsJsContent: productsJs,
    postsJsContent: postsJs,
    sitemapXmlContent: fs.readFileSync(sitemapXmlPath, 'utf8'),
  });
  const sitemapOutDir = path.join(outDir, 'sitemap');
  fs.mkdirSync(sitemapOutDir, { recursive: true });
  fs.writeFileSync(path.join(sitemapOutDir, 'index.html'), builtSitemapHtml, 'utf8');
}
