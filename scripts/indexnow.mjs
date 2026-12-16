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
}

const sitemap = fs.readFileSync('sitemap.xml', 'utf8');
const mainUrls = [...sitemap.matchAll(/<loc>(https:\/\/myhealthunbox\.com\/[^<]*)<\/loc>/g)].map((m) => m[1]);

await submitBatch('myhealthunbox.com', mainUrls);
for (const sub of [
  'audifort.myhealthunbox.com',
  'kerassentials.myhealthunbox.com',
  'phytomem-one.myhealthunbox.com',
  'joint-genesis.myhealthunbox.com',
  'pineal-guardianx.myhealthunbox.com',
  'gluco6.myhealthunbox.com',
  'visiflora.myhealthunbox.com',
]) {
  await submitBatch(sub, [`https://${sub}/`]);
}
