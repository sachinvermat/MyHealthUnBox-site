import { next, rewrite } from '@vercel/functions';

const INDEXNOW_KEY = 'e8b4c9a1f2d74a8b9c3e5f1a2b4d6e80';

const SUBDOMAINS = {
  'phytomem-one.myhealthunbox.com': {
    slug: 'phytomem-one',
    assetPrefix: '/images/phytomem-one/',
    sitemapImage: 'https://phytomem-one.myhealthunbox.com/images/phytomem-one/banner-img.png',
    lastmod: '2026-12-15',
  },
  'kerassentials.myhealthunbox.com': {
    slug: 'kerassentials',
    assetPrefix: '/images/kerassentials/',
    sitemapImage:
      'https://kerassentials.myhealthunbox.com/images/kerassentials/introducting_kerassentials-new.png',
    lastmod: '2026-12-15',
  },
  'audifort.myhealthunbox.com': {
    slug: 'audifort',
    assetPrefix: '/images/audifort/',
    sitemapImage: 'https://audifort.myhealthunbox.com/images/audifort/bottle-label.png',
    lastmod: '2026-12-15',
  },
  'joint-genesis.myhealthunbox.com': {
    slug: 'joint-genesis',
    assetPrefix: '/images/joint-genesis/',
    sitemapImage: 'https://joint-genesis.myhealthunbox.com/images/joint-genesis/bottle.webp',
    lastmod: '2026-12-16',
  },
  'pineal-guardianx.myhealthunbox.com': {
    slug: 'pineal-guardianx',
    assetPrefix: '/images/pineal-guardianx/',
    sitemapImage: 'https://pineal-guardianx.myhealthunbox.com/images/pineal-guardianx/hero.jpg',
    lastmod: '2026-12-16',
  },
  'gluco6.myhealthunbox.com': {
    slug: 'gluco6',
    assetPrefix: '/images/gluco6/',
    sitemapImage: 'https://gluco6.myhealthunbox.com/images/gluco6/bottle.webp',
    lastmod: '2026-12-16',
  },
  'visiflora.myhealthunbox.com': {
    slug: 'visiflora',
    assetPrefix: '/images/visiflora/',
    sitemapImage: 'https://visiflora.myhealthunbox.com/images/visiflora/hero.jpg',
    lastmod: '2026-12-16',
  },
};

const PENDING_SUBDOMAINS = {};

function buildRobots(host) {
  return `User-agent: *\nAllow: /\n\nSitemap: https://${host}/sitemap.xml\n`;
}

function buildSitemap(host, imageUrl, lastmod) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>https://${host}/</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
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
    if (url.pathname === `/${INDEXNOW_KEY}.txt`) {
      return new Response(`${INDEXNOW_KEY}\n`, {
        status: 200,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      });
    }
    if (url.pathname === '/robots.txt') {
      return new Response(buildRobots(host), {
        status: 200,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      });
    }
    if (url.pathname === '/sitemap.xml') {
      return new Response(buildSitemap(host, site.sitemapImage, site.lastmod), {
        status: 200,
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
      });
    }
    if (url.pathname === '/' || url.pathname === '/index.html') {
      return rewrite(new URL(`/${site.slug}/index.html`, request.url));
    }
    return new Response('Not Found', { status: 404 });
  }

  if (PENDING_SUBDOMAINS[host]) {
    return new Response(null, {
      status: 302,
      headers: {
        Location: PENDING_SUBDOMAINS[host],
        'X-Robots-Tag': 'noindex, nofollow',
        'Cache-Control': 'no-store',
      },
    });
  }

  for (const { slug } of Object.values(SUBDOMAINS)) {
    if (url.pathname === `/${slug}` || url.pathname.startsWith(`/${slug}/`)) {
      return new Response('Not Found', { status: 404 });
    }
  }

  if (host.endsWith('.vercel.app')) {
    return next({ headers: { 'x-robots-tag': 'noindex, nofollow' } });
  }

  return next();
}
