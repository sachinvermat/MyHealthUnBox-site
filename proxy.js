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
    lastmod: '2026-12-21',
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
  'dentabiome.myhealthunbox.com': {
    "slug": "dentabiome",
    "rewritePath": "/subdomains/dentabiome/index.html",
    "assetPrefix": "/images/dentabiome/",
    "sitemapImage": "https://dentabiome.myhealthunbox.com/images/dentabiome/sub-hero.webp",
    "lastmod": "2026-12-21",
    "catalog": {
      "name": "DentaBiome",
      "category": "Dental Health",
      "format": "Chewable tablets",
      "summary": "DentaBiome delivers Berry Frost oral postbiotic chewable tablets formulated to support gum comfort, fresh breath, and enamel wellness."
    }
  },
  'provadent.myhealthunbox.com': {
    "slug": "provadent",
    "rewritePath": "/subdomains/provadent/index.html",
    "assetPrefix": "/images/provadent/",
    "sitemapImage": "https://provadent.myhealthunbox.com/images/provadent/sub-hero.webp",
    "lastmod": "2026-12-21",
    "catalog": {
      "name": "ProvaDent",
      "category": "Dental Health",
      "format": "Chewable tablets",
      "summary": "Chewable oral probiotic tablets combining 4 probiotic strains, xylitol, cranberry extract, and BioFresh Clean Complex for daily dental hygiene."
    }
  },
  'quietplus.myhealthunbox.com': {
    "slug": "quietplus",
    "rewritePath": "/subdomains/quietplus/index.html",
    "assetPrefix": "/images/quietplus/",
    "sitemapImage": "https://quietplus.myhealthunbox.com/images/quietplus/sub-hero.png",
    "lastmod": "2026-12-21",
    "catalog": {
      "name": "Quietum Plus",
      "category": "Hearing Support",
      "format": "Capsules",
      "summary": "18-plant, vitamin, and amino-acid capsules formulated to nourish ear-to-brain nerve signaling, circulation, and daily auditory comfort."
    }
  },
  'arcticblast.myhealthunbox.com': {
    "slug": "arcticblast",
    "rewritePath": "/subdomains/arcticblast/index.html",
    "assetPrefix": "/images/arcticblast/",
    "sitemapImage": "https://arcticblast.myhealthunbox.com/images/arcticblast/sub-hero.png",
    "lastmod": "2026-12-21",
    "catalog": {
      "name": "Arctic Blast",
      "category": "Joint & Bone Support",
      "format": "Cooling drops",
      "summary": "Topical menthol and DMSO cooling drops designed for temporary relief of occasional joint and muscle discomfort, backed by a 365-day guarantee."
    }
  },
  'jointvive.myhealthunbox.com': {
    "slug": "jointvive",
    "rewritePath": "/subdomains/jointvive/index.html",
    "assetPrefix": "/images/jointvive/",
    "sitemapImage": "https://jointvive.myhealthunbox.com/images/jointvive/sub-hero.avif",
    "lastmod": "2026-12-21",
    "catalog": {
      "name": "JointVive",
      "category": "Joint & Bone Support",
      "format": "Liquid drops",
      "summary": "Plant-based 9-botanical liquid drop formula designed to support daily joint comfort, flexibility, and mobility with a 365-day refund policy."
    }
  },
  'zeneara.myhealthunbox.com': {
    "slug": "zeneara",
    "rewritePath": "/subdomains/zeneara/index.html",
    "assetPrefix": "/images/zeneara/",
    "sitemapImage": "https://zeneara.myhealthunbox.com/images/zeneara/sub-hero.png",
    "lastmod": "2026-12-21",
    "catalog": {
      "name": "Zeneara",
      "category": "Hearing Support",
      "format": "Capsules",
      "summary": "Zeneara is a stimulant-free hearing support capsule pairing ginkgo biloba, taurine, B6, zinc, probiotics, and calming botanicals."
    }
  },
  'breathe.myhealthunbox.com': {
    "slug": "breathe",
    "rewritePath": "/subdomains/breathe/index.html",
    "assetPrefix": "/images/breathe/",
    "sitemapImage": "https://breathe.myhealthunbox.com/images/breathe/sub-hero.png",
    "lastmod": "2026-12-21",
    "catalog": {
      "name": "Breathe",
      "category": "General Wellness",
      "format": "Liquid drops",
      "summary": "Botanical liquid drops featuring mullein, elderberry, and Mentha extracts to support daily respiratory comfort and year-round lung wellness."
    }
  },
  'neurovera.myhealthunbox.com': {
    "slug": "neurovera",
    "rewritePath": "/subdomains/neurovera/index.html",
    "assetPrefix": "/images/neurovera/",
    "sitemapImage": "https://neurovera.myhealthunbox.com/images/neurovera/sub-hero.avif",
    "lastmod": "2026-12-21",
    "catalog": {
      "name": "NeuroVera",
      "category": "Brain & Memory Support",
      "format": "Liquid drops",
      "summary": "Plant-based, non-GMO liquid drops featuring Lion's Mane, Bacopa, Gotu Kola, Schisandra, and Shilajit to support memory and daily energy."
    }
  },
  'sugar-defender.myhealthunbox.com': {
    "slug": "sugar-defender",
    "rewritePath": "/subdomains/sugar-defender/index.html",
    "assetPrefix": "/images/sugar-defender/",
    "sitemapImage": "https://sugar-defender.myhealthunbox.com/images/sugar-defender/sub-hero.webp",
    "lastmod": "2026-12-21",
    "catalog": {
      "name": "Sugar Defender",
      "category": "Blood Sugar Support",
      "format": "Liquid drops",
      "summary": "Sublingual liquid blood sugar support drops combining Chromium, Gymnema, and six plant extracts, backed by a 60-day U.S. money-back guarantee."
    }
  },
  'glucoberry.myhealthunbox.com': {
    "slug": "glucoberry",
    "rewritePath": "/subdomains/glucoberry/index.html",
    "assetPrefix": "/images/glucoberry/",
    "sitemapImage": "https://glucoberry.myhealthunbox.com/images/glucoberry/sub-hero.png",
    "lastmod": "2026-12-21",
    "catalog": {
      "name": "GlucoBerry",
      "category": "Blood Sugar Support",
      "format": "Capsules",
      "summary": "Doctor-formulated MD/Process capsules pairing maqui berry extract, chromium, biotin, and gymnema leaf to support kidney blood sugar drainage."
    }
  },
  'slimcrystal.myhealthunbox.com': {
    "slug": "slimcrystal",
    "rewritePath": "/subdomains/slimcrystal/index.html",
    "assetPrefix": "/images/slimcrystal/",
    "sitemapImage": "https://slimcrystal.myhealthunbox.com/images/slimcrystal/sub-hero.jpg",
    "lastmod": "2026-12-21",
    "catalog": {
      "name": "SlimCrystal",
      "category": "Weight Management",
      "format": "Crystal bottle",
      "summary": "Reusable crystal water bottle housing 9 natural crystal types to encourage 2-3L daily hydration for weight management, digestion, and energy."
    }
  },
  'the-prostate-protocol.myhealthunbox.com': {
    "slug": "the-prostate-protocol",
    "rewritePath": "/subdomains/the-prostate-protocol/index.html",
    "assetPrefix": "/images/the-prostate-protocol/",
    "sitemapImage": "https://the-prostate-protocol.myhealthunbox.com/images/the-prostate-protocol/sub-hero.jpg",
    "lastmod": "2026-12-21",
    "catalog": {
      "name": "The Prostate Protocol",
      "category": "Men's Health",
      "format": "Digital PDF guide",
      "summary": "A $49 digital PDF guide by Scott Davis focusing on grocery-store foods, gut microbiome, and lifestyle habits for enlarged prostate symptoms."
    }
  },
  'lymph-tonic.myhealthunbox.com': {
    "slug": "lymph-tonic",
    "rewritePath": "/subdomains/lymph-tonic/index.html",
    "assetPrefix": "/images/lymph-tonic/",
    "sitemapImage": "https://lymph-tonic.myhealthunbox.com/images/lymph-tonic/sub-hero.png",
    "lastmod": "2026-12-21",
    "catalog": {
      "name": "Lymph Tonic",
      "category": "General Wellness",
      "format": "Liquid drops",
      "summary": "Alcohol-free botanical liquid drops combining Boswellia, Curcumin, Horse Chestnut, and Nattokinase for daily lymphatic and fluid balance."
    }
  },
  'joint-n-11.myhealthunbox.com': {
    "slug": "joint-n-11",
    "rewritePath": "/subdomains/joint-n-11/index.html",
    "assetPrefix": "/images/joint-n-11/",
    "sitemapImage": "https://joint-n-11.myhealthunbox.com/images/joint-n-11/sub-hero.png",
    "lastmod": "2026-12-21",
    "catalog": {
      "name": "Joint N-11",
      "category": "Joint & Bone Support",
      "format": "Capsules",
      "summary": "Niacinamide, Turmeric, MSM, and Boswellia capsules by Zenith Labs designed to nourish cartilage and support comfortable joint mobility."
    }
  },
  'bellyflush.myhealthunbox.com': {
    "slug": "bellyflush",
    "rewritePath": "/subdomains/bellyflush/index.html",
    "assetPrefix": "/images/bellyflush/",
    "sitemapImage": "https://bellyflush.myhealthunbox.com/images/bellyflush/sub-hero.png",
    "lastmod": "2026-12-21",
    "catalog": {
      "name": "BellyFlush",
      "category": "Gut Health",
      "format": "Capsules",
      "summary": "Simple Promise BellyFlush is an 11-ingredient gut health capsule formula pairing herbal motility botanicals with soothing roots for regularity."
    }
  },
  'balmorex.myhealthunbox.com': {
    "slug": "balmorex",
    "rewritePath": "/subdomains/balmorex/index.html",
    "assetPrefix": "/images/balmorex/",
    "sitemapImage": "https://balmorex.myhealthunbox.com/images/balmorex/sub-hero.png",
    "lastmod": "2026-12-21",
    "catalog": {
      "name": "Balmorex Pro",
      "category": "Joint & Bone Support",
      "format": "Topical cream",
      "summary": "Fast-absorbing 27-in-1 topical cream with MSM, arnica, hemp seed oil, and frankincense for daily joint, back, and muscle comfort."
    }
  },
  'biovanish.myhealthunbox.com': {
    "slug": "biovanish",
    "rewritePath": "/subdomains/biovanish/index.html",
    "assetPrefix": "/images/biovanish/",
    "sitemapImage": "https://biovanish.myhealthunbox.com/images/biovanish/sub-hero.png",
    "lastmod": "2026-12-21",
    "catalog": {
      "name": "BioVanish",
      "category": "Metabolism Support",
      "format": "Drink mix",
      "summary": "WellMe BioVanish is a cocoa-flavored drink mix combining coconut 9-c fats, L-theanine, and B vitamins to support BHB fat metabolism."
    }
  },
  'nagano-tonic.myhealthunbox.com': {
    "slug": "nagano-tonic",
    "rewritePath": "/subdomains/nagano-tonic/index.html",
    "assetPrefix": "/images/nagano-tonic/",
    "sitemapImage": "https://nagano-tonic.myhealthunbox.com/images/nagano-tonic/sub-hero.png",
    "lastmod": "2026-12-21",
    "catalog": {
      "name": "Nagano Tonic",
      "category": "Metabolism Support",
      "format": "Powder elixir",
      "summary": "Daily 4g metabolism-support powder elixir combining green tea EGCG, adaptogens, greens, and probiotics with a 180-day refund guarantee."
    }
  },
  'neuroquiet.myhealthunbox.com': {
    "slug": "neuroquiet",
    "rewritePath": "/subdomains/neuroquiet/index.html",
    "assetPrefix": "/images/neuroquiet/",
    "sitemapImage": "https://neuroquiet.myhealthunbox.com/images/neuroquiet/sub-hero.png",
    "lastmod": "2026-12-21",
    "catalog": {
      "name": "NeuroQuiet",
      "category": "Hearing Support",
      "format": "Oral spray",
      "summary": "Sublingual oral spray combining Alpha-GPC, GABA, L-Dopa Bean, Moomiyo, L-Arginine, and L-Tyrosine for daily ear and cognitive support."
    }
  },
  'nervefresh.myhealthunbox.com': {
    "slug": "nervefresh",
    "rewritePath": "/subdomains/nervefresh/index.html",
    "assetPrefix": "/images/nervefresh/",
    "sitemapImage": "https://nervefresh.myhealthunbox.com/images/nervefresh/sub-hero.png",
    "lastmod": "2026-12-21",
    "catalog": {
      "name": "Nerve Fresh",
      "category": "General Wellness",
      "format": "Capsules",
      "summary": "Once-daily 5-botanical Phytosome capsules by Dr. Mikel Daniels for nerve comfort, priced $39–$69/bottle with a 180-day guarantee."
    }
  },
  'rhythmone.myhealthunbox.com': {
    "slug": "rhythmone",
    "rewritePath": "/subdomains/rhythmone/index.html",
    "assetPrefix": "/images/rhythmone/",
    "sitemapImage": "https://rhythmone.myhealthunbox.com/images/rhythmone/sub-hero.avif",
    "lastmod": "2026-12-21",
    "catalog": {
      "name": "RhythmONE",
      "category": "Brain & Memory Support",
      "format": "Liquid drops",
      "summary": "Plant-based liquid drops featuring Lion's Mane, Bacopa, and Shilajit to support memory function, pineal health, and daily energy."
    }
  },
  'vision20.myhealthunbox.com': {
    "slug": "vision20",
    "rewritePath": "/subdomains/vision20/index.html",
    "assetPrefix": "/images/vision20/",
    "sitemapImage": "https://vision20.myhealthunbox.com/images/vision20/sub-hero.png",
    "lastmod": "2026-12-21",
    "catalog": {
      "name": "Vision 20",
      "category": "Vision & Eye Health",
      "format": "Capsules",
      "summary": "Doctor-formulated Zenith Labs Vision 20 capsules combining lutein, zeaxanthin, zinc, and 7 antioxidants for daily eye health."
    }
  },
  'longevity-activator.myhealthunbox.com': {
    "slug": "longevity-activator",
    "rewritePath": "/subdomains/longevity-activator/index.html",
    "assetPrefix": "/images/longevity-activator/",
    "sitemapImage": "https://longevity-activator.myhealthunbox.com/images/longevity-activator/sub-hero.png",
    "lastmod": "2026-12-21",
    "catalog": {
      "name": "Longevity Activator",
      "category": "Energy & Vitality",
      "format": "Capsules",
      "summary": "Daily Zenith Labs capsules with EGCG, fisetin, and resveratrol formulated to support autophagy, cellular renewal, energy, and healthy aging."
    }
  },
  'metanail-complex.myhealthunbox.com': {
    "slug": "metanail-complex",
    "rewritePath": "/subdomains/metanail-complex/index.html",
    "assetPrefix": "/images/metanail-complex/",
    "sitemapImage": "https://metanail-complex.myhealthunbox.com/images/metanail-complex/sub-hero.png",
    "lastmod": "2026-12-21",
    "catalog": {
      "name": "Metanail Complex",
      "category": "Skin, Hair & Beauty",
      "format": "Topical serum",
      "summary": "A 20-in-1 topical serum combining botanical extracts, vitamins C and E, MSM, and hyaluronic acid to support nail, cuticle, and foot skin health."
    }
  },
  'sleep-revive.myhealthunbox.com': {
    "slug": "sleep-revive",
    "rewritePath": "/subdomains/sleep-revive/index.html",
    "assetPrefix": "/images/sleep-revive/",
    "sitemapImage": "https://sleep-revive.myhealthunbox.com/images/sleep-revive/sub-hero.png",
    "lastmod": "2026-12-21",
    "catalog": {
      "name": "Sleep Revive",
      "category": "Sleep Support",
      "format": "Digital program",
      "summary": "100% digital sleep coaching program by Zach Zenios & Critical Bench teaching tongue posture, sinus clearance, and bedside breathing routines."
    }
  },
  'cardioshield.myhealthunbox.com': {
    "slug": "cardioshield",
    "rewritePath": "/subdomains/cardioshield/index.html",
    "assetPrefix": "/images/cardioshield/",
    "sitemapImage": "https://cardioshield.myhealthunbox.com/images/cardioshield/sub-hero.jpg",
    "lastmod": "2026-12-21",
    "catalog": {
      "name": "Cardio Shield",
      "category": "Heart Health",
      "format": "Capsules",
      "summary": "Botanical heart-health capsules featuring Hawthorn Leaf, Olive Leaf, Green Tea, and Garlic to support healthy blood pressure and blood flow."
    }
  },
  'venoplus8.myhealthunbox.com': {
    "slug": "venoplus8",
    "rewritePath": "/subdomains/venoplus8/index.html",
    "assetPrefix": "/images/venoplus8/",
    "sitemapImage": "https://venoplus8.myhealthunbox.com/images/venoplus8/sub-hero.png",
    "lastmod": "2026-12-21",
    "catalog": {
      "name": "VenoPlus 8",
      "category": "Heart Health",
      "format": "Powder mix",
      "summary": "A daily nitric oxide and antioxidant heart-health powder mix featuring MenaQ7, RedNite beetroot, Pomella, and magnesium for circulation support."
    }
  },
  'advanced-amino-formula.myhealthunbox.com': {
    "slug": "advanced-amino-formula",
    "rewritePath": "/subdomains/advanced-amino-formula/index.html",
    "assetPrefix": "/images/advanced-amino-formula/",
    "sitemapImage": "https://advanced-amino-formula.myhealthunbox.com/images/advanced-amino-formula/sub-hero.png",
    "lastmod": "2026-12-21",
    "catalog": {
      "name": "Advanced Amino Formula",
      "category": "Energy & Vitality",
      "format": "Tablets",
      "summary": "Vegan 8-essential-amino-acid tablets from Advanced Bionutritionals formulated to support muscle protein synthesis, energy, and recovery."
    }
  },
  'kerafirm-pro.myhealthunbox.com': {
    "slug": "kerafirm-pro",
    "rewritePath": "/subdomains/kerafirm-pro/index.html",
    "assetPrefix": "/images/kerafirm-pro/",
    "sitemapImage": "https://kerafirm-pro.myhealthunbox.com/images/kerafirm-pro/hero.png",
    "lastmod": "2026-12-22",
    "catalog": {
      "name": "KeraFirm Pro",
      "category": "Skin, Hair & Beauty",
      "format": "Topical liquid",
      "summary": "1 fl oz (30 mL) external brush-on nail and cuticle formula pairing 5% Undecylenic Acid USP with Tea Tree, Almond, Flaxseed, Aloe, and Lavender oils."
    }
  },
  'reviralis.myhealthunbox.com': {
    "slug": "reviralis",
    "rewritePath": "/subdomains/reviralis/index.html",
    "assetPrefix": "/images/reviralis/",
    "sitemapImage": "https://reviralis.myhealthunbox.com/images/reviralis/hero.png",
    "lastmod": "2026-12-22",
    "catalog": {
      "name": "Reviralis",
      "category": "General Wellness",
      "format": "Capsules",
      "summary": "4-step immune and nerve resilience capsule pairing Bacopa Monnieri, Olive Leaf, Green Tea EGCG, Licorice Root, Zinc, Selenium, and B-Complex vitamins."
    }
  },
  'neurothrive.myhealthunbox.com': {
    "slug": "neurothrive",
    "rewritePath": "/subdomains/neurothrive/index.html",
    "assetPrefix": "/images/neurothrive/",
    "sitemapImage": "https://neurothrive.myhealthunbox.com/images/neurothrive/hero.png",
    "lastmod": "2026-12-22",
    "catalog": {
      "name": "NeuroThrive",
      "category": "Brain & Memory Support",
      "format": "Capsules",
      "summary": "Okinawan-inspired brain and mitochondrial memory capsules combining PQQ, Bacopa Monnieri, Alpha-GPC, GABA, and Vitamins D3, B3, and B6."
    }
  },
  'cellucare.myhealthunbox.com': {
    "slug": "cellucare",
    "rewritePath": "/subdomains/cellucare/index.html",
    "assetPrefix": "/images/cellucare/",
    "sitemapImage": "https://cellucare.myhealthunbox.com/images/cellucare/hero.png",
    "lastmod": "2026-12-22",
    "catalog": {
      "name": "CelluCare",
      "category": "Blood Sugar Support",
      "format": "Capsules",
      "summary": "Daily blood sugar and vitality capsules combining Turmeric Rhizome, Gymnema, Banaba Leaf, Pine Bark, Eleuthero, Cocoa Bean, and Butcher's Broom."
    }
  },
  'venus-factor.myhealthunbox.com': {
    "slug": "venus-factor",
    "rewritePath": "/subdomains/venus-factor/index.html",
    "assetPrefix": "/images/venus-factor/",
    "sitemapImage": "https://venus-factor.myhealthunbox.com/images/venus-factor/hero.png",
    "lastmod": "2026-12-22",
    "catalog": {
      "name": "Venus Factor",
      "category": "Weight Management",
      "format": "Digital program",
      "summary": "Women's 12-week nutrition and strength workout system by John Barban featuring Virtual Nutritionist calorie-macro software and progressive resistance routines."
    }
  },
  'sonovive.myhealthunbox.com': {
    "slug": "sonovive",
    "rewritePath": "/subdomains/sonovive/index.html",
    "assetPrefix": "/images/sonovive/",
    "sitemapImage": "https://sonovive.myhealthunbox.com/images/sonovive/hero.png",
    "lastmod": "2026-12-22",
    "catalog": {
      "name": "SonoVive",
      "category": "Hearing Support",
      "format": "Capsules",
      "summary": "Daily hearing and auditory nerve capsules blending Ginkgo Biloba, St. John's Wort, Bacopa Monnieri, L-Glutamine, N-Acetyl L-Carnitine, Vinpocetine, and Huperzine-A."
    }
  },
  'fire-formula.myhealthunbox.com': {
    "slug": "fire-formula",
    "rewritePath": "/subdomains/fire-formula/index.html",
    "assetPrefix": "/images/fire-formula/",
    "sitemapImage": "https://fire-formula.myhealthunbox.com/images/fire-formula/hero.png",
    "lastmod": "2026-12-22",
    "catalog": {
      "name": "Fire Formula",
      "category": "Men's Health",
      "format": "Capsules",
      "summary": "Male stamina and vitality capsules by ClubHouse Supplements pairing chelated zinc, P-5-P B6, Vitamin E, and a 2,400 mg L-Tyrosine, Ashwagandha, Maca, and Fenugreek blend."
    }
  },
  'endopeak.myhealthunbox.com': {
    "slug": "endopeak",
    "rewritePath": "/subdomains/endopeak/index.html",
    "assetPrefix": "/images/endopeak/",
    "sitemapImage": "https://endopeak.myhealthunbox.com/images/endopeak/hero.jpg",
    "lastmod": "2026-12-22",
    "catalog": {
      "name": "EndoPeak",
      "category": "Men's Health",
      "format": "Capsules",
      "summary": "Men's circulation, endurance, and vitality capsules featuring Hawthorn Berry, Tribulus, Chrysin, Epimedium, Saw Palmetto, Tongkat Ali, Winged Treebine, and Magnesium."
    }
  },
  'memovolt.myhealthunbox.com': {
    "slug": "memovolt",
    "rewritePath": "/subdomains/memovolt/index.html",
    "assetPrefix": "/images/memovolt/",
    "sitemapImage": "https://memovolt.myhealthunbox.com/images/memovolt/hero.png",
    "lastmod": "2026-12-22",
    "catalog": {
      "name": "MemoVolt",
      "category": "Brain & Memory Support",
      "format": "Capsules",
      "summary": "10-in-1 dual-defense memory and metabolic brain formula combining Saffron, Fucoxanthin, Fucoidan, Oleuropein, Berberine HCl, Cinnamon, Banaba, Kudzu, and Morosil."
    }
  },
  'cognicare-pro.myhealthunbox.com': {
    "slug": "cognicare-pro",
    "rewritePath": "/subdomains/cognicare-pro/index.html",
    "assetPrefix": "/images/cognicare-pro/",
    "sitemapImage": "https://cognicare-pro.myhealthunbox.com/images/cognicare-pro/hero.png",
    "lastmod": "2026-12-22",
    "catalog": {
      "name": "CogniCare Pro",
      "category": "Brain & Memory Support",
      "format": "Capsules",
      "summary": "Non-habit-forming cognitive and memory support capsules blending Green Coffee Bean, L-Tyrosine, Theobromine, Bacopa Monnieri, Rhodiola Root, and Huperzia Serrata."
    }
  },
  'critical-t.myhealthunbox.com': {
    "slug": "critical-t",
    "rewritePath": "/subdomains/critical-t/index.html",
    "assetPrefix": "/images/critical-t/",
    "sitemapImage": "https://critical-t.myhealthunbox.com/images/critical-t/hero.jpg",
    "lastmod": "2026-12-22",
    "catalog": {
      "name": "Critical-T",
      "category": "Men's Health",
      "format": "Capsules",
      "summary": "Men's hormone balance and stamina capsules pairing Tongkat Ali, DIM (Diindolylmethane), White Button Mushroom, Acacetin, and Vitamin D3."
    }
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
