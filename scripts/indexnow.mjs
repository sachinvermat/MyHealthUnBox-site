import dns from 'node:dns';
import fs from 'node:fs';

dns.setDefaultResultOrder('ipv4first');

const KEY = 'e8b4c9a1f2d74a8b9c3e5f1a2b4d6e80';
const ENDPOINT = 'https://api.indexnow.org/indexnow';

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function submitBatch(host, urlList) {
  const payload = {
    host,
    key: KEY,
    keyLocation: `https://${host}/${KEY}.txt`,
    urlList,
  };
  let lastStatus = 0;
  let lastMsg = '';
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify(payload),
      });
      const text = await res.text();
      lastStatus = res.status;
      lastMsg = text.slice(0, 120);
      if (res.ok || res.status === 202) {
        console.log(`${host}: HTTP ${res.status} (${urlList.length} URLs)${text ? ' - ' + text : ''}`);
        return true;
      }
      if (res.status < 500 && res.status !== 429) {
        break;
      }
    } catch (err) {
      lastMsg = err.message;
    }
    if (attempt < 3) await sleep(600 * attempt);
  }
  console.warn(`WARN ${host}: HTTP ${lastStatus} (${urlList.length} URLs) ${lastMsg}`);
  return false;
}

const sitemap = fs.readFileSync('sitemap.xml', 'utf8');
const mainUrls = [...sitemap.matchAll(/<loc>(https:\/\/myhealthunbox\.com\/[^<]*)<\/loc>/g)].map((m) => m[1]);

let failures = 0;
if (!(await submitBatch('myhealthunbox.com', mainUrls))) failures++;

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
  if (!(await submitBatch(sub, [`https://${sub}/`]))) failures++;
}

console.log(`IndexNow completed across 1 main host + ${subdomains.length} subdomains (warnings: ${failures}).`);
