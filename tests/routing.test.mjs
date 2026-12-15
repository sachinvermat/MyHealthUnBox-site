import test from 'node:test';
import assert from 'node:assert/strict';
import proxy from '../proxy.js';

for (const [host, slug] of [
  ['phytomem-one.myhealthunbox.com', 'phytomem-one'],
  ['kerassentials.myhealthunbox.com', 'kerassentials'],
  ['audifort.myhealthunbox.com', 'audifort'],
]) {
  test(`subdomain ${host} serves only its landing page, robots.txt, and sitemap.xml`, async () => {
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
  });
}

test('main domain myhealthunbox.com passes through unaffected and hides isolated subdomains', async () => {
  const mainRoot = proxy(
    new Request('https://myhealthunbox.com/', {
      headers: { host: 'myhealthunbox.com' },
    })
  );
  assert.equal(mainRoot.headers.get('x-middleware-next'), '1');

  for (const slug of ['phytomem-one', 'kerassentials', 'audifort']) {
    const hidden = proxy(
      new Request(`https://myhealthunbox.com/${slug}/`, {
        headers: { host: 'myhealthunbox.com' },
      })
    );
    assert.equal(hidden.status, 404);
  }
});
