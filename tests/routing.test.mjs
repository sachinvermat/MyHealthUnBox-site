import test from 'node:test';
import assert from 'node:assert/strict';
import proxy from '../proxy.js';

const PURE_SUBDOMAINS = [
  ['phytomem-one.myhealthunbox.com', 'phytomem-one', '/phytomem-one/index.html'],
  ['kerassentials.myhealthunbox.com', 'kerassentials', '/kerassentials/index.html'],
  ['audifort.myhealthunbox.com', 'audifort', '/audifort/index.html'],
  ['joint-genesis.myhealthunbox.com', 'joint-genesis', '/joint-genesis/index.html'],
  ['pineal-guardianx.myhealthunbox.com', 'pineal-guardianx', '/pineal-guardianx/index.html'],
  ['gluco6.myhealthunbox.com', 'gluco6', '/gluco6/index.html'],
  ['visiflora.myhealthunbox.com', 'visiflora', '/visiflora/index.html'],
];

const DEDICATED_SUBDOMAINS = [
  ['protoflow.myhealthunbox.com', 'protoflow', '/subdomains/protoflow/index.html'],
  ['prodentim.myhealthunbox.com', 'prodentim', '/subdomains/prodentim/index.html'],
  ['neura.myhealthunbox.com', 'neura', '/subdomains/neura/index.html'],
  ['titanflow.myhealthunbox.com', 'titanflow', '/subdomains/titanflow/index.html'],
  ['metabo-drops.myhealthunbox.com', 'metabo-drops', '/subdomains/metabo-drops/index.html'],
  ['neuroprime.myhealthunbox.com', 'neuroprime', '/subdomains/neuroprime/index.html'],
  ['javaburn.myhealthunbox.com', 'javaburn', '/subdomains/javaburn/index.html'],
  ['cholibrium.myhealthunbox.com', 'cholibrium', '/subdomains/cholibrium/index.html'],
  ['igenics.myhealthunbox.com', 'igenics', '/subdomains/igenics/index.html'],
  ['finessa.myhealthunbox.com', 'finessa', '/subdomains/finessa/index.html'],
  ['ikaria-juice.myhealthunbox.com', 'ikaria-juice', '/subdomains/ikaria-juice/index.html'],
];

for (const [host, , rewritePath] of [...PURE_SUBDOMAINS, ...DEDICATED_SUBDOMAINS]) {
  test(`subdomain ${host} serves only its landing page, robots.txt, sitemap.xml, and IndexNow key`, async () => {
    const rootRes = proxy(new Request(`https://${host}/`, { headers: { host } }));
    assert.equal(rootRes.headers.get('x-middleware-rewrite'), `https://${host}${rewritePath}`);

    const blocked = proxy(new Request(`https://${host}/zencortex/`, { headers: { host } }));
    assert.equal(blocked.status, 404);

    const robotsRes = proxy(new Request(`https://${host}/robots.txt`, { headers: { host } }));
    assert.equal(robotsRes.status, 200);
    assert.match(await robotsRes.text(), new RegExp(`${host}/sitemap\\.xml`));

    const sitemapRes = proxy(new Request(`https://${host}/sitemap.xml`, { headers: { host } }));
    assert.equal(sitemapRes.status, 200);
    assert.match(await sitemapRes.text(), new RegExp(`<loc>https://${host}/</loc>`));

    const indexNowRes = proxy(
      new Request(`https://${host}/e8b4c9a1f2d74a8b9c3e5f1a2b4d6e80.txt`, { headers: { host } })
    );
    assert.equal(indexNowRes.status, 200);
    assert.equal((await indexNowRes.text()).trim(), 'e8b4c9a1f2d74a8b9c3e5f1a2b4d6e80');
  });
}

test('main domain myhealthunbox.com preserves main product pages and blocks direct /subdomains/ and pure-subdomain paths; vercel preview is noindex', () => {
  const mainRoot = proxy(new Request('https://myhealthunbox.com/', { headers: { host: 'myhealthunbox.com' } }));
  assert.equal(mainRoot.headers.get('x-middleware-next'), '1');

  const mainProtoflow = proxy(
    new Request('https://myhealthunbox.com/protoflow/', { headers: { host: 'myhealthunbox.com' } })
  );
  assert.equal(mainProtoflow.headers.get('x-middleware-next'), '1');

  const vercelPreview = proxy(
    new Request('https://myhealthunbox-site.vercel.app/', { headers: { host: 'myhealthunbox-site.vercel.app' } })
  );
  assert.equal(vercelPreview.headers.get('x-middleware-next'), '1');
  assert.match(vercelPreview.headers.get('x-robots-tag') || '', /noindex/i);

  for (const [, slug] of PURE_SUBDOMAINS) {
    const hidden = proxy(new Request(`https://myhealthunbox.com/${slug}/`, { headers: { host: 'myhealthunbox.com' } }));
    assert.equal(hidden.status, 404);
  }
  for (const [, slug] of DEDICATED_SUBDOMAINS) {
    const hiddenSub = proxy(
      new Request(`https://myhealthunbox.com/subdomains/${slug}/`, { headers: { host: 'myhealthunbox.com' } })
    );
    assert.equal(hiddenSub.status, 404);
  }
});
