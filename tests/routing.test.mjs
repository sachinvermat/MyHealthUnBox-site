import test from 'node:test';
import assert from 'node:assert/strict';
import proxy from '../proxy.js';

for (const [host, slug] of [
  ['phytomem-one.myhealthunbox.com', 'phytomem-one'],
  ['kerassentials.myhealthunbox.com', 'kerassentials'],
  ['audifort.myhealthunbox.com', 'audifort'],
]) {
  test(`subdomain ${host} serves only its landing page, robots.txt, sitemap.xml, and IndexNow key`, async () => {
    const rootRes = proxy(
      new Request(`https://${host}/`, { headers: { host } })
    );
    assert.equal(rootRes.headers.get('x-middleware-rewrite'), `https://${host}/${slug}/index.html`);

    const blocked = proxy(
      new Request(`https://${host}/zencortex/`, { headers: { host } })
    );
    assert.equal(blocked.status, 404);

    const robotsRes = proxy(
      new Request(`https://${host}/robots.txt`, { headers: { host } })
    );
    assert.equal(robotsRes.status, 200);
    assert.match(await robotsRes.text(), new RegExp(`${host}/sitemap\\.xml`));

    const sitemapRes = proxy(
      new Request(`https://${host}/sitemap.xml`, { headers: { host } })
    );
    assert.equal(sitemapRes.status, 200);
    assert.match(await sitemapRes.text(), new RegExp(`<loc>https://${host}/</loc>`));

    const indexNowRes = proxy(
      new Request(`https://${host}/e8b4c9a1f2d74a8b9c3e5f1a2b4d6e80.txt`, { headers: { host } })
    );
    assert.equal(indexNowRes.status, 200);
    assert.equal((await indexNowRes.text()).trim(), 'e8b4c9a1f2d74a8b9c3e5f1a2b4d6e80');
  });
}

test('pre-launch subdomains redirect without indexing duplicate homepage', () => {
  for (const host of [
    'joint-genesis.myhealthunbox.com',
    'pineal-guardianx.myhealthunbox.com',
    'gluco6.myhealthunbox.com',
    'visiflora.myhealthunbox.com',
  ]) {
    const res = proxy(new Request(`https://${host}/`, { headers: { host } }));
    assert.equal(res.status, 302);
    assert.match(res.headers.get('x-robots-tag') || '', /noindex/i);
    assert.match(res.headers.get('location') || '', /^https:\/\/myhealthunbox\.com\/blog\//);
  }
});

test('main domain myhealthunbox.com passes through unaffected and hides isolated subdomains; vercel preview is noindex', () => {
  const mainRoot = proxy(
    new Request('https://myhealthunbox.com/', {
      headers: { host: 'myhealthunbox.com' },
    })
  );
  assert.equal(mainRoot.headers.get('x-middleware-next'), '1');

  const vercelPreview = proxy(
    new Request('https://myhealthunbox-site.vercel.app/', {
      headers: { host: 'myhealthunbox-site.vercel.app' },
    })
  );
  assert.equal(vercelPreview.headers.get('x-middleware-next'), '1');
  assert.match(vercelPreview.headers.get('x-robots-tag') || '', /noindex/i);

  for (const slug of ['phytomem-one', 'kerassentials', 'audifort']) {
    const hidden = proxy(
      new Request(`https://myhealthunbox.com/${slug}/`, {
        headers: { host: 'myhealthunbox.com' },
      })
    );
    assert.equal(hidden.status, 404);
  }
});
