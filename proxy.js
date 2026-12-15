import { next, rewrite } from '@vercel/functions';

const SUBDOMAINS = {
  'phytomem-one.myhealthunbox.com': {
    slug: 'phytomem-one',
    assetPrefix: '/images/phytomem-one/',
    sitemapImage: 'https://phytomem-one.myhealthunbox.com/images/phytomem-one/banner-img.png',
  },
  'kerassentials.myhealthunbox.com': {
    slug: 'kerassentials',
    assetPrefix: '/images/kerassentials/',
    sitemapImage:
      'https://kerassentials.myhealthunbox.com/images/kerassentials/introducting_kerassentials-new.png',
  },
  'audifort.myhealthunbox.com': {
    slug: 'audifort',
    assetPrefix: '/images/audifort/',
    sitemapImage: 'https://audifort.myhealthunbox.com/images/audifort/bottle-label.png',
  },
};

function buildRobots(host) {
  return `User-agent: *\nAllow: /\n\nSitemap: https://${host}/sitemap.xml\n`;
}

function buildSitemap(host, imageUrl) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>https://${host}/</loc>
    <lastmod>2026-12-14</lastmod>
    <priority>1.0</priority>
    <image:image>
      <image:loc>${imageUrl}</image:loc>
    </image:image>
  </url>
</urlset>
`;
}

export default function proxy(request) {
  const host = (request.headers.get('host') || '').split(':')[0].toLowerCase();
  const url = new URL(request.url);
  const site = SUBDOMAINS[host];

  if (site) {
    if (url.pathname.startsWith(site.assetPrefix)) {
      return next();
    }
    if (url.pathname === '/robots.txt') {
      return new Response(buildRobots(host), {
        status: 200,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      });
    }
    if (url.pathname === '/sitemap.xml') {
      return new Response(buildSitemap(host, site.sitemapImage), {
        status: 200,
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
      });
    }
    if (url.pathname === '/' || url.pathname === '/index.html') {
      return rewrite(new URL(`/${site.slug}/index.html`, request.url));
    }
    return new Response('Not Found', { status: 404 });
  }

  for (const { slug } of Object.values(SUBDOMAINS)) {
    if (url.pathname === `/${slug}` || url.pathname.startsWith(`/${slug}/`)) {
      return new Response('Not Found', { status: 404 });
    }
  }

  return next();
}
