import dns from 'node:dns';
import fs from 'node:fs';

dns.setDefaultResultOrder('ipv4first');

const KEY = 'e8b4c9a1f2d74a8b9c3e5f1a2b4d6e80';

async function submitBatch(host, urlList) {
  const payload = {
    host,
    key: KEY,
    keyLocation: `https://${host}/${KEY}.txt`,
    urlList,
  };
  const res = await fetch('https://www.bing.com/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });
  const text = await res.text();
  console.log(`${host}: HTTP ${res.status} (${urlList.length} URLs)${text ? ' - ' + text : ''}`);
  if (!res.ok && res.status !== 202) {
    throw new Error(`IndexNow failed for ${host}: HTTP ${res.status}`);
  }
}

const sitemap = fs.readFileSync('sitemap.xml', 'utf8');
const mainUrls = [...sitemap.matchAll(/<loc>(https:\/\/myhealthunbox\.com\/[^<]*)<\/loc>/g)].map((m) => m[1]);

await submitBatch('myhealthunbox.com', mainUrls);

// Dynamically discover all active subdomains configured in proxy.js
const proxySrc = fs.readFileSync('proxy.js', 'utf8');
const subdomainsBlock = proxySrc.match(/const SUBDOMAINS\s*=\s*\{([\s\S]*?)\n\};/)?.[1] || '';
const discoveredSubs = [...subdomainsBlock.matchAll(/'([a-z0-9.-]+\.myhealthunbox\.com)'\s*:/g)].map((m) => m[1]);
const fallbackSubs = [
  'audifort.myhealthunbox.com',
  'kerassentials.myhealthunbox.com',
  'phytomem-one.myhealthunbox.com',
  'joint-genesis.myhealthunbox.com',
  'pineal-guardianx.myhealthunbox.com',
  'gluco6.myhealthunbox.com',
  'visiflora.myhealthunbox.com',
];
const subdomains = [...new Set(discoveredSubs.length ? discoveredSubs : fallbackSubs)];

for (const sub of subdomains) {
  await submitBatch(sub, [`https://${sub}/`]);
}
