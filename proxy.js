import { next, rewrite } from '@vercel/functions';

const SUBDOMAIN_HOST = 'phytomem-one.myhealthunbox.com';
const SUBDOMAIN_ROBOTS =
  'User-agent: *\nAllow: /\n\nSitemap: https://phytomem-one.myhealthunbox.com/sitemap.xml\n';
const SUBDOMAIN_SITEMAP = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>https://phytomem-one.myhealthunbox.com/</loc>
    <lastmod>2026-12-14</lastmod>
    <priority>1.0</priority>
    <image:image>
      <image:loc>https://phytomem-one.myhealthunbox.com/images/phytomem-one/banner-img.png</image:loc>
    </image:image>
  </url>
</urlset>
`;

export default function proxy(request) {
  const host = (request.headers.get('host') || '').split(':')[0].toLowerCase();
  const url = new URL(request.url);

  if (host === SUBDOMAIN_HOST) {
    if (url.pathname.startsWith('/images/phytomem-one/')) {
      return next();
    }
    if (url.pathname === '/robots.txt') {
      return new Response(SUBDOMAIN_ROBOTS, {
        status: 200,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      });
    }
    if (url.pathname === '/sitemap.xml') {
      return new Response(SUBDOMAIN_SITEMAP, {
        status: 200,
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
      });
    }
    if (url.pathname === '/' || url.pathname === '/index.html') {
      return rewrite(new URL('/phytomem-one/index.html', request.url));
    }
    return new Response('Not Found', { status: 404 });
  }

  if (url.pathname === '/phytomem-one' || url.pathname.startsWith('/phytomem-one/')) {
    return new Response('Not Found', { status: 404 });
  }

  return next();
}
