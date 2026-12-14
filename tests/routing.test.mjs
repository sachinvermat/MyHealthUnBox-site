import test from 'node:test';
import assert from 'node:assert/strict';
import proxy from '../proxy.js';

test('subdomain phytomem-one.myhealthunbox.com serves only the landing page and blocks main-site routes', async () => {
  const rootRes = proxy(
    new Request('https://phytomem-one.myhealthunbox.com/', {
      headers: { host: 'phytomem-one.myhealthunbox.com' },
    })
  );
  assert.equal(rootRes.headers.get('x-middleware-rewrite'), 'https://phytomem-one.myhealthunbox.com/phytomem-one/index.html');

  const blocked = proxy(
    new Request('https://phytomem-one.myhealthunbox.com/zencortex/', {
      headers: { host: 'phytomem-one.myhealthunbox.com' },
    })
  );
  assert.equal(blocked.status, 404);

  const robotsRes = proxy(
    new Request('https://phytomem-one.myhealthunbox.com/robots.txt', {
      headers: { host: 'phytomem-one.myhealthunbox.com' },
    })
  );
  assert.equal(robotsRes.status, 200);
  assert.match(await robotsRes.text(), /phytomem-one\.myhealthunbox\.com\/sitemap\.xml/);

  const sitemapRes = proxy(
    new Request('https://phytomem-one.myhealthunbox.com/sitemap.xml', {
      headers: { host: 'phytomem-one.myhealthunbox.com' },
    })
  );
  assert.equal(sitemapRes.status, 200);
  assert.match(await sitemapRes.text(), /<loc>https:\/\/phytomem-one\.myhealthunbox\.com\/<\/loc>/);
});

test('main domain myhealthunbox.com passes through unaffected and hides /phytomem-one/', async () => {
  const mainRoot = proxy(
    new Request('https://myhealthunbox.com/', {
      headers: { host: 'myhealthunbox.com' },
    })
  );
  assert.equal(mainRoot.headers.get('x-middleware-next'), '1');

  const hidden = proxy(
    new Request('https://myhealthunbox.com/phytomem-one/', {
      headers: { host: 'myhealthunbox.com' },
    })
  );
  assert.equal(hidden.status, 404);
});
