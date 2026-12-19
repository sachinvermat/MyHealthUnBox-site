import { next, rewrite } from '@vercel/functions';

const INDEXNOW_KEY = 'e8b4c9a1f2d74a8b9c3e5f1a2b4d6e80';

export const SUBDOMAINS = {
  'phytomem-one.myhealthunbox.com': {
    slug: 'phytomem-one',
    rewritePath: '/phytomem-one/index.html',
    assetPrefix: '/images/phytomem-one/',
    sitemapImage: 'https://phytomem-one.myhealthunbox.com/images/phytomem-one/banner-img.png',
    lastmod: '2026-12-15',
    blockOnMain: true,
  },
  'kerassentials.myhealthunbox.com': {
    slug: 'kerassentials',
    rewritePath: '/kerassentials/index.html',
    assetPrefix: '/images/kerassentials/',
    sitemapImage:
      'https://kerassentials.myhealthunbox.com/images/kerassentials/introducting_kerassentials-new.png',
    lastmod: '2026-12-15',
    blockOnMain: true,
  },
  'audifort.myhealthunbox.com': {
    slug: 'audifort',
    rewritePath: '/audifort/index.html',
    assetPrefix: '/images/audifort/',
    sitemapImage: 'https://audifort.myhealthunbox.com/images/audifort/bottle-label.png',
    lastmod: '2026-12-15',
    blockOnMain: true,
  },
  'joint-genesis.myhealthunbox.com': {
    slug: 'joint-genesis',
    rewritePath: '/joint-genesis/index.html',
    assetPrefix: '/images/joint-genesis/',
    sitemapImage: 'https://joint-genesis.myhealthunbox.com/images/joint-genesis/bottle.webp',
    lastmod: '2026-12-16',
    blockOnMain: true,
  },
  'pineal-guardianx.myhealthunbox.com': {
    slug: 'pineal-guardianx',
    rewritePath: '/pineal-guardianx/index.html',
    assetPrefix: '/images/pineal-guardianx/',
    sitemapImage: 'https://pineal-guardianx.myhealthunbox.com/images/pineal-guardianx/hero.jpg',
    lastmod: '2026-12-16',
    blockOnMain: true,
  },
  'gluco6.myhealthunbox.com': {
    slug: 'gluco6',
    rewritePath: '/gluco6/index.html',
    assetPrefix: '/images/gluco6/',
    sitemapImage: 'https://gluco6.myhealthunbox.com/images/gluco6/bottle.webp',
    lastmod: '2026-12-16',
    blockOnMain: true,
  },
  'visiflora.myhealthunbox.com': {
    slug: 'visiflora',
    rewritePath: '/visiflora/index.html',
    assetPrefix: '/images/visiflora/',
    sitemapImage: 'https://visiflora.myhealthunbox.com/images/visiflora/hero.jpg',
    lastmod: '2026-12-16',
    blockOnMain: true,
  },
  'protoflow.myhealthunbox.com': {
    slug: 'protoflow',
    rewritePath: '/subdomains/protoflow/index.html',
    assetPrefix: '/images/protoflow/',
    sitemapImage: 'https://protoflow.myhealthunbox.com/images/protoflow/sub-hero.jpg',
    lastmod: '2026-12-19',
    catalog: {
      name: 'Protoflow',
      category: "Men's Health",
      format: 'Capsules',
      summary: 'Botanical prostate, bladder & urinary flow support with Saw Palmetto, Hawthorn, Ginseng & Epimedium (60 capsules).',
    },
  },
  'prodentim.myhealthunbox.com': {
    slug: 'prodentim',
    rewritePath: '/subdomains/prodentim/index.html',
    assetPrefix: '/images/prodentim/',
    sitemapImage: 'https://prodentim.myhealthunbox.com/images/prodentim/sub-bottle.webp',
    lastmod: '2026-12-19',
    catalog: {
      name: 'ProDentim',
      category: 'Dental Health',
      format: 'Chewable tablets',
      summary: '3.5B CFU chewable oral probiotic tablets (L. paracasei, BL-04, L. reuteri) with Inulin & Malic Acid for gum wellness.',
    },
  },
  'neura.myhealthunbox.com': {
    slug: 'neura',
    rewritePath: '/subdomains/neura/index.html',
    assetPrefix: '/images/neura/',
    sitemapImage: 'https://neura.myhealthunbox.com/images/neura/sub-hero.jpg',
    lastmod: '2026-12-19',
    catalog: {
      name: 'Neura',
      category: 'Brain & Memory Support',
      format: 'Capsules',
      summary: "Caffeine-free vegan memory & focus capsules combining Lion's Mane, Bacopa Monnieri, Goji Berry & Shilajit.",
    },
  },
  'titanflow.myhealthunbox.com': {
    slug: 'titanflow',
    rewritePath: '/subdomains/titanflow/index.html',
    assetPrefix: '/images/titanflow/',
    sitemapImage: 'https://titanflow.myhealthunbox.com/images/titanflow/sub-hero.jpg',
    lastmod: '2026-12-19',
    catalog: {
      name: 'TitanFlow',
      category: "Men's Health",
      format: 'Capsules',
      summary: 'Doctor-formulated urinary flow support featuring Pumpkin Seed Oil (500 mg), Pygeum, Beta-Sitosterol & Lycopene.',
    },
  },
  'metabo-drops.myhealthunbox.com': {
    slug: 'metabo-drops',
    rewritePath: '/subdomains/metabo-drops/index.html',
    assetPrefix: '/images/metabo-drops/',
    sitemapImage: 'https://metabo-drops.myhealthunbox.com/images/metabo-drops/sub-hero.jpg',
    lastmod: '2026-12-19',
    catalog: {
      name: 'Metabo Drops',
      category: 'Metabolism Support',
      format: 'Liquid drops',
      summary: 'Tasteless liquid morning coffee drops with Green Tea EGCG, Green Coffee Bean, L-Carnitine, Chromium & L-Theanine.',
    },
  },
  'neuroprime.myhealthunbox.com': {
    slug: 'neuroprime',
    rewritePath: '/subdomains/neuroprime/index.html',
    assetPrefix: '/images/neuroprime/',
    sitemapImage: 'https://neuroprime.myhealthunbox.com/images/neuroprime/sub-hero.jpg',
    lastmod: '2026-12-19',
    catalog: {
      name: 'NeuroPrime',
      category: 'Brain & Memory Support',
      format: 'Liquid drops',
      summary: "9-botanical liquid cognitive drops blending Bacopa, Lion's Mane, Ginkgo Biloba, Pine Bark, Moringa & Spirulina.",
    },
  },
  'javaburn.myhealthunbox.com': {
    slug: 'javaburn',
    rewritePath: '/subdomains/javaburn/index.html',
    assetPrefix: '/images/javaburn/',
    sitemapImage: 'https://javaburn.myhealthunbox.com/images/javaburn/sub-pouch.webp',
    lastmod: '2026-12-19',
    catalog: {
      name: 'Java Burn',
      category: 'Metabolism Support',
      format: 'Powder packets',
      summary: 'Tasteless single-serve coffee packets with Chlorogenic Acid, Green Tea EGCG, L-Theanine, L-Carnitine & Chromium.',
    },
  },
  'cholibrium.myhealthunbox.com': {
    slug: 'cholibrium',
    rewritePath: '/subdomains/cholibrium/index.html',
    assetPrefix: '/images/cholibrium/',
    sitemapImage: 'https://cholibrium.myhealthunbox.com/images/cholibrium/sub-hero.jpg',
    lastmod: '2026-12-19',
    catalog: {
      name: 'Cholibrium',
      category: 'Heart Health',
      format: 'Capsules',
      summary: "1,330 mg 10-mushroom cardiovascular & lipid balance blend featuring Reishi, Shiitake, Maitake, Cordyceps & Lion's Mane.",
    },
  },
  'igenics.myhealthunbox.com': {
    slug: 'igenics',
    rewritePath: '/subdomains/igenics/index.html',
    assetPrefix: '/images/igenics/',
    sitemapImage: 'https://igenics.myhealthunbox.com/images/igenics/sub-hero.jpg',
    lastmod: '2026-12-19',
    catalog: {
      name: 'iGenics',
      category: 'Vision & Eye Health',
      format: 'Capsules',
      summary: 'AREDS-2 inspired macular & ocular wellness formula with Lutein, Zeaxanthin, Bilberry, Saffron, Ginkgo & BioPerine.',
    },
  },
  'finessa.myhealthunbox.com': {
    slug: 'finessa',
    rewritePath: '/subdomains/finessa/index.html',
    assetPrefix: '/images/finessa/',
    sitemapImage: 'https://finessa.myhealthunbox.com/images/finessa/sub-hero.jpg',
    lastmod: '2026-12-19',
    catalog: {
      name: 'Finessa',
      category: 'Gut Health',
      format: 'Powder',
      summary: 'Gut-liver axis digestive powder combining Dandelion, Silymarin, Artichoke, Cascara Sagrada & 3B CFU probiotics.',
    },
  },
  'ikaria-juice.myhealthunbox.com': {
    slug: 'ikaria-juice',
    rewritePath: '/subdomains/ikaria-juice/index.html',
    assetPrefix: '/images/ikaria-juice/',
    sitemapImage: 'https://ikaria-juice.myhealthunbox.com/images/ikaria-juice/sub-hero.jpg',
    lastmod: '2026-12-19',
    catalog: {
      name: 'Ikaria Juice',
      category: 'Weight Management',
      format: 'Powder',
      summary: 'Metabolic superfood powder with Fucoxanthin, Milk Thistle, Resveratrol, Green Tea EGCG & Citrus Pectin.',
    },
  },
};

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
      return rewrite(new URL(site.rewritePath, request.url));
    }
    return new Response('Not Found', { status: 404 });
  }

  if (url.pathname === '/subdomains' || url.pathname.startsWith('/subdomains/')) {
    return new Response('Not Found', { status: 404 });
  }

  for (const entry of Object.values(SUBDOMAINS)) {
    if (entry.blockOnMain && (url.pathname === `/${entry.slug}` || url.pathname.startsWith(`/${entry.slug}/`))) {
      return new Response('Not Found', { status: 404 });
    }
  }

  if (host.endsWith('.vercel.app')) {
    return next({ headers: { 'x-robots-tag': 'noindex, nofollow' } });
  }

  return next();
}
