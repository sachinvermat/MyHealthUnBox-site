import fs from 'node:fs';
import path from 'node:path';

export const GOOGLE_VERIFY = 'qBXmLiLXv8-A5f5hbgouGC6WBsLuP1f0eAFKcCSyJIY';
export const BING_VERIFY = '6D6A891F887D53DB68F32560903CAC0C';
export const INDEXNOW_KEY = 'e8b4c9a1f2d74a8b9c3e5f1a2b4d6e80';

function decodeEntities(str) {
  return String(str)
    .replace(/&amp;/g, '&')
    .replace(/&trade;|&#8482;/gi, '™')
    .replace(/&reg;|&#174;/gi, '®')
    .replace(/&ldquo;|&rdquo;|&quot;/gi, '"')
    .replace(/&lsquo;|&rsquo;|&#39;/gi, "'")
    .replace(/&ndash;|&mdash;/gi, '-')
    .replace(/&middot;/gi, '·')
    .replace(/&rarr;/gi, '→')
    .replace(/\s+/g, ' ')
    .trim();
}

export function collectHtmlPages(rootDir = process.cwd()) {
  const candidates = [
    'index.html',
    'audifort/index.html',
    'kerassentials/index.html',
    'phytomem-one/index.html',
    'joint-genesis/index.html',
    'pineal-guardianx/index.html',
    'gluco6/index.html',
    'visiflora/index.html',
    'zencortex/index.html',
    'java-burn/index.html',
    'protoflow/index.html',
    'prodentim/index.html',
    'neura/index.html',
    'titanflow/index.html',
    'metabo-drops/index.html',
    'neuroprime/index.html',
    'cholibrium/index.html',
    'igenics/index.html',
    'finessa/index.html',
    'ikaria-juice/index.html',
    'reviralis/index.html',
    'neurothrive/index.html',
    'cellucare/index.html',
    'venus-factor/index.html',
    'sonovive/index.html',
    'fire-formula/index.html',
    'endopeak/index.html',
    'memovolt/index.html',
    'cognicare-pro/index.html',
    'critical-t/index.html',
    'nerve-armor/index.html',
    'pulmo-balance/index.html',
    'fluxactive/index.html',
    'okinawa-flat-belly-tonic/index.html',
    'moderndaysexualman/index.html',
    'whispeara/index.html',
    'sugarmute/index.html',
    'glycomute/index.html',
    'synevra-ultralift/index.html',
    'aquaburn/index.html',
    'cognisurge/index.html',
    'jointglide/index.html',
    'nervesooth/index.html',
    'gutvita/index.html',
    'tcontrol24/index.html',
    'memoryfuel/index.html',
    'collagen-refresh/index.html',
    'gutgo42/index.html',
    'electroslim/index.html',
    'axavive/index.html',
    'thyrafemme/index.html',
    'neuro-flush-protocol/index.html',
    'nervala/index.html',
    'about/index.html',
    'editorial-policy/index.html',
    'contact/index.html',
    'sitemap/index.html',
    'blog/index.html',
  ];
  const subdomainsDir = path.join(rootDir, 'subdomains');
  if (fs.existsSync(subdomainsDir)) {
    for (const entry of fs.readdirSync(subdomainsDir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        const idx = `subdomains/${entry.name}/index.html`;
        if (fs.existsSync(path.join(rootDir, idx))) candidates.push(idx);
      }
    }
  }
  const blogDir = path.join(rootDir, 'blog');
  if (fs.existsSync(blogDir)) {
    for (const entry of fs.readdirSync(blogDir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        const idx = `blog/${entry.name}/index.html`;
        if (fs.existsSync(path.join(rootDir, idx))) candidates.push(idx);
      }
    }
  }
  return candidates.filter((rel) => fs.existsSync(path.join(rootDir, rel)));
}

export function auditPage(relPath, rootDir = process.cwd()) {
  const html = fs.readFileSync(path.join(rootDir, relPath), 'utf8');
  const errors = [];

  const langMatch = html.match(/<html[^>]*\blang=["']([^"']+)["']/i);
  if (!langMatch || langMatch[1].toLowerCase() !== 'en-us') {
    errors.push(`Expected <html lang="en-US">, got ${langMatch?.[1] || 'MISSING'}`);
  }

  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? decodeEntities(titleMatch[1]) : '';
  if (!title) errors.push('Missing <title>');
  else if (title.length < 30 || title.length > 68) {
    errors.push(`<title> rendered length ${title.length} outside 30-68 chars ("${title}")`);
  }

  const descMatch =
    html.match(/<meta[^>]*\bname=["']description["'][^>]*\bcontent="([^"]*)"/i) ||
    html.match(/<meta[^>]*\bname=["']description["'][^>]*\bcontent='([^']*)'/i);
  const desc = descMatch ? decodeEntities(descMatch[1]) : '';
  if (!desc) errors.push('Missing meta description');
  else if (desc.length < 120 || desc.length > 162) {
    errors.push(`Meta description rendered length ${desc.length} outside 120-162 chars`);
  }

  const canonMatch = html.match(/<link[^>]*\brel=["']canonical["'][^>]*\bhref=["']([^"']+)["']/i);
  if (!canonMatch || !canonMatch[1].startsWith('https://')) {
    errors.push('Missing or non-HTTPS canonical link');
  }

  if (!/hreflang=["']en-us["']/i.test(html)) errors.push('Missing hreflang="en-US"');
  if (!/hreflang=["']x-default["']/i.test(html)) errors.push('Missing hreflang="x-default"');
  if (!/<meta[^>]*\bname=["']geo\.region["'][^>]*\bcontent=["']US["']/i.test(html)) {
    errors.push('Missing geo.region="US"');
  }
  if (!/<meta[^>]*\bname=["']keywords["'][^>]*\bcontent=["'][^"']+["']/i.test(html)) {
    errors.push('Missing meta keywords for Bing exact-match alignment');
  }

  const robotsMatch = html.match(/<meta[^>]*\bname=["']robots["'][^>]*\bcontent=["']([^"']+)["']/i);
  if (!robotsMatch || !/index/i.test(robotsMatch[1]) || !/follow/i.test(robotsMatch[1]) || !/max-image-preview:large/i.test(robotsMatch[1])) {
    errors.push('Robots meta must include index, follow, and max-image-preview:large');
  }

  if (!html.includes(GOOGLE_VERIFY)) errors.push('Missing Google Search Console verification tag');
  if (!html.includes(BING_VERIFY)) errors.push('Missing Bing Webmaster verification tag');

  if (!/<meta[^>]*property=["']og:locale["'][^>]*content=["']en_US["']/i.test(html)) {
    errors.push('Missing og:locale="en_US"');
  }
  if (!/property=["']og:title["']/i.test(html) || !/property=["']og:description["']/i.test(html) || !/property=["']og:image["']/i.test(html)) {
    errors.push('Missing OpenGraph title/description/image');
  }
  if (!/name=["']twitter:card["']/i.test(html)) errors.push('Missing twitter:card');

  const jsonLds = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  if (!jsonLds.length) {
    errors.push('Missing Schema.org JSON-LD');
  } else {
    for (const block of jsonLds) {
      try {
        const parsed = JSON.parse(block[1]);
        const stack = [parsed];
        while (stack.length) {
          const node = stack.pop();
          if (!node || typeof node !== 'object') continue;
          if (Array.isArray(node)) {
            for (const item of node) stack.push(item);
            continue;
          }
          const types = Array.isArray(node['@type']) ? node['@type'] : [node['@type']];
          if (types.includes('Product') && !node.offers && !node.review && !node.aggregateRating) {
            errors.push('Product JSON-LD missing offers, review, or aggregateRating (use Thing for Article.about)');
          }
          for (const val of Object.values(node)) {
            if (val && typeof val === 'object') stack.push(val);
          }
        }
      } catch (err) {
        errors.push(`Invalid JSON-LD: ${err.message}`);
      }
    }
  }

  if (/^blog\/[^/]+\/index\.html$/i.test(relPath.replace(/\\/g, '/')) && /<div[^>]*id=["']relgrid["'][^>]*>\s*<\/div>/i.test(html)) {
    errors.push('Blog post has empty #relgrid without static SSR cross-links');
  }

  const markupOnly = html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '');

  const headings = [...markupOnly.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)].map((m) => ({
    level: Number(m[1]),
    text: decodeEntities(m[2].replace(/<[^>]+>/g, '')),
  }));
  const h1Count = headings.filter((h) => h.level === 1).length;
  if (h1Count !== 1) errors.push(`Expected exactly 1 <h1>, found ${h1Count}`);
  for (let i = 1; i < headings.length; i++) {
    if (headings[i].level - headings[i - 1].level > 1) {
      errors.push(`Skipped heading level H${headings[i - 1].level} -> H${headings[i].level} ("${headings[i].text.slice(0, 40)}")`);
    }
  }

  const imgs = [...markupOnly.matchAll(/<img\b([^>]*)>/gi)].map((m) => m[1]);
  for (const attrs of imgs) {
    const src = (attrs.match(/\bsrc=["']([^"']+)["']/i) || [])[1] || '';
    if (!/\balt=["'][^"']+["']/i.test(attrs)) errors.push(`Image missing alt (${src})`);
    if (!/\bwidth=/i.test(attrs) || !/\bheight=/i.test(attrs)) errors.push(`Image missing width/height (${src})`);
    if (src && !src.startsWith('http') && !src.startsWith('data:')) {
      const target = path.join(rootDir, src.replace(/^\//, ''));
      if (!fs.existsSync(target)) errors.push(`Broken local image src (${src})`);
    }
  }

  const affLinks = [...markupOnly.matchAll(/<a\b([^>]*href=["']https?:\/\/[^"']*(hop\.clickbank\.net|buygoods|digistore24|clkbank)[^"']*["'][^>]*)>/gi)];
  for (const link of affLinks) {
    const attrs = link[1];
    const rel = (attrs.match(/\brel=["']([^"']+)["']/i) || [])[1] || '';
    if (!/\bsponsored\b/i.test(rel) || !/\bnofollow\b/i.test(rel) || !/\bnoopener\b/i.test(rel)) {
      errors.push(`Affiliate link missing rel="sponsored nofollow noopener": ${attrs.slice(0, 90)}`);
    }
  }

  return { file: relPath, titleLen: title.length, descLen: desc.length, errors };
}

if (process.argv[1] && import.meta.url.endsWith(path.basename(process.argv[1]))) {
  const rootDir = process.cwd();
  const pages = collectHtmlPages(rootDir);
  let totalErrors = 0;
  for (const page of pages) {
    const res = auditPage(page, rootDir);
    if (res.errors.length) {
      console.log(`FAIL ${res.file} (${res.errors.length} issues)`);
      for (const e of res.errors) console.log(`  - ${e}`);
      totalErrors += res.errors.length;
    } else {
      console.log(`PASS ${res.file} (title=${res.titleLen}, desc=${res.descLen})`);
    }
  }
  console.log(`\nAudited ${pages.length} pages; total issues: ${totalErrors}`);
  if (totalErrors > 0) process.exitCode = 1;
}
