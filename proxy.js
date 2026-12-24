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
  'nerve-armor.myhealthunbox.com': {
    "slug": "nerve-armor",
    "rewritePath": "/subdomains/nerve-armor/index.html",
    "assetPrefix": "/images/nerve-armor/",
    "sitemapImage": "https://nerve-armor.myhealthunbox.com/images/nerve-armor/hero.png",
    "lastmod": "2026-12-23",
    "catalog": {
      "name": "Nerve Armor",
      "category": "General Wellness",
      "format": "Capsules",
      "summary": "Nerve Armor is a 5-ingredient vegetarian capsule supplement combining 450 mg palmitoylethanolamide (PEA), 150 mg alpha-lipoic acid, 150 mg corydalis, 150 mg gotu kola, and 50 mg benfotiamine per serving to support peripheral nerve comfort and myelin protection."
    }
  },
  'pulmo-balance.myhealthunbox.com': {
    "slug": "pulmo-balance",
    "rewritePath": "/subdomains/pulmo-balance/index.html",
    "assetPrefix": "/images/pulmo-balance/",
    "sitemapImage": "https://pulmo-balance.myhealthunbox.com/images/pulmo-balance/hero.png",
    "lastmod": "2026-12-23",
    "catalog": {
      "name": "Pulmo-Balance",
      "category": "General Wellness",
      "format": "Capsules",
      "summary": "Pulmo-Balance is a U.S.-assembled capsule supplement combining mullein, tiger milk mushroom, maritime pine bark, quercetin, stinging nettle, bromelain, and BioPerine to support daily respiratory comfort and mucus clearance."
    }
  },
  'fluxactive.myhealthunbox.com': {
    "slug": "fluxactive",
    "rewritePath": "/subdomains/fluxactive/index.html",
    "assetPrefix": "/images/fluxactive/",
    "sitemapImage": "https://fluxactive.myhealthunbox.com/images/fluxactive/hero.png",
    "lastmod": "2026-12-23",
    "catalog": {
      "name": "Fluxactive Complete",
      "category": "Men's Health",
      "format": "Capsules",
      "summary": "A 14-in-1 vegan, non-GMO prostate and bladder support capsule formula from Phytothrive Labs, made in a U.S. GMP facility and backed by a 60-day ClickBank guarantee."
    }
  },
  'okinawa-flat-belly-tonic.myhealthunbox.com': {
    "slug": "okinawa-flat-belly-tonic",
    "rewritePath": "/subdomains/okinawa-flat-belly-tonic/index.html",
    "assetPrefix": "/images/okinawa-flat-belly-tonic/",
    "sitemapImage": "https://okinawa-flat-belly-tonic.myhealthunbox.com/images/okinawa-flat-belly-tonic/hero.png",
    "lastmod": "2026-12-23",
    "catalog": {
      "name": "Okinawa Flat Belly Tonic",
      "category": "Weight Management",
      "format": "Powder mix",
      "summary": "Okinawa Flat Belly Tonic is a once-daily morning powder mix blending polyphenol-rich fruit extracts, green tea EGCG, bitter melon, prebiotic fiber, and 9 probiotic strains for metabolism and digestive support."
    }
  },
  'moderndaysexualman.myhealthunbox.com': {
    "slug": "moderndaysexualman",
    "rewritePath": "/subdomains/moderndaysexualman/index.html",
    "assetPrefix": "/images/moderndaysexualman/",
    "sitemapImage": "https://moderndaysexualman.myhealthunbox.com/images/moderndaysexualman/hero.png",
    "lastmod": "2026-12-23",
    "catalog": {
      "name": "Modern Day Sexual Man",
      "category": "Men's Health",
      "format": "Digital program",
      "summary": "Digital video and audio coaching program by Hypnotica (Eric Von Sydow) aimed at reducing sexual performance anxiety, building arousal awareness, and strengthening partner communication. Typically $47 promo ($67-$97 retail) with a 60-day ClickBank guarantee."
    }
  },
  'whispeara.myhealthunbox.com': {
    "slug": "whispeara",
    "rewritePath": "/subdomains/whispeara/index.html",
    "assetPrefix": "/images/whispeara/",
    "sitemapImage": "https://whispeara.myhealthunbox.com/images/whispeara/hero.png",
    "lastmod": "2026-12-23",
    "catalog": {
      "name": "Whispeara",
      "category": "Hearing Support",
      "format": "Oral spray",
      "summary": "U.S.-assembled liquid hearing and relaxation support supplement combining GABA, Maca Root, Grape Seed, Green Tea, Capsicum Annuum, and Gymnema Sylvestre, priced at $49-$79 per bottle with a 90-day guarantee."
    }
  },
  'sugarmute.myhealthunbox.com': {
    "slug": "sugarmute",
    "rewritePath": "/subdomains/sugarmute/index.html",
    "assetPrefix": "/images/sugarmute/",
    "sitemapImage": "https://sugarmute.myhealthunbox.com/images/sugarmute/hero.jpg",
    "lastmod": "2026-12-23",
    "catalog": {
      "name": "SugarMute",
      "category": "Blood Sugar Support",
      "format": "Capsules",
      "summary": "SugarMute is a U.S.-assembled blood sugar support capsule combining black walnut, flaxseed, plum, aloe vera, Lactobacillus acidophilus, and glucomannan, sold via ClickBank ($49-$79/bottle) with a 90-day refund guarantee."
    }
  },
  'glycomute.myhealthunbox.com': {
    "slug": "glycomute",
    "rewritePath": "/subdomains/glycomute/index.html",
    "assetPrefix": "/images/glycomute/",
    "sitemapImage": "https://glycomute.myhealthunbox.com/images/glycomute/hero.png",
    "lastmod": "2026-12-23",
    "catalog": {
      "name": "GlycoMute",
      "category": "Blood Sugar Support",
      "format": "Capsules",
      "summary": "A 13-ingredient U.S.-assembled blood sugar support capsule featuring Banaba, White Mulberry, Gymnema, Bitter Melon, Biotin, and Vitamin E, backed by a 90-day guarantee."
    }
  },
  'synevra-ultralift.myhealthunbox.com': {
    "slug": "synevra-ultralift",
    "rewritePath": "/subdomains/synevra-ultralift/index.html",
    "assetPrefix": "/images/synevra-ultralift/",
    "sitemapImage": "https://synevra-ultralift.myhealthunbox.com/images/synevra-ultralift/hero.png",
    "lastmod": "2026-12-23",
    "catalog": {
      "name": "Synevra UltraLift",
      "category": "Skin, Hair & Beauty",
      "format": "Serum / Cream",
      "summary": "A Swiss-inspired dual-action skincare system pairing the topical UltraLift peptide and vitamin C serum with optional VitaLock oral beauty nutrients, priced from $158 to $294 with a 60-day guarantee."
    }
  },
  'aquaburn.myhealthunbox.com': {
    "slug": "aquaburn",
    "rewritePath": "/subdomains/aquaburn/index.html",
    "assetPrefix": "/images/aquaburn/",
    "sitemapImage": "https://aquaburn.myhealthunbox.com/images/aquaburn/hero.png",
    "lastmod": "2026-12-23",
    "catalog": {
      "name": "AquaBurn",
      "category": "Weight Management",
      "format": "Liquid drops",
      "summary": "AquaBurn is a U.S.-made morning metabolic and weight-support supplement sold in 30-day supply bottles ($39-$79/bottle) featuring resveratrol, quercetin, green tea, fucoxanthin, Panax ginseng, warming spices, and a 180-day guarantee."
    }
  },
  'cognisurge.myhealthunbox.com': {
    "slug": "cognisurge",
    "rewritePath": "/subdomains/cognisurge/index.html",
    "assetPrefix": "/images/cognisurge/",
    "sitemapImage": "https://cognisurge.myhealthunbox.com/images/cognisurge/pack6.avif",
    "lastmod": "2026-12-23",
    "catalog": {
      "name": "CogniSurge",
      "category": "Brain & Memory Support",
      "format": "Capsules",
      "summary": "CogniSurge is a stimulant-free cognitive and memory support capsule featuring Bacopa monnieri, Lion's Mane, Shilajit, Gotu Kola, and Schisandra, sold in 2-, 4-, and 6-bottle bundles ($98-$174) with a 365-day ClickBank guarantee."
    }
  },
  'jointglide.myhealthunbox.com': {
    "slug": "jointglide",
    "rewritePath": "/subdomains/jointglide/index.html",
    "assetPrefix": "/images/jointglide/",
    "sitemapImage": "https://jointglide.myhealthunbox.com/images/jointglide/hero.png",
    "lastmod": "2026-12-23",
    "catalog": {
      "name": "JointGlide",
      "category": "Joint & Bone Support",
      "format": "Capsules",
      "summary": "JointGlide is a 10-ingredient vegetarian capsule supplement presented by athletic trainer Chris Ohocinski and marketed by Critical Nutrition Labs via ClickBank, designed to support cartilage integrity, balanced matrix metalloproteinase activity, and daily joint comfort."
    }
  },
  'nervesooth.myhealthunbox.com': {
    "slug": "nervesooth",
    "rewritePath": "/subdomains/nervesooth/index.html",
    "assetPrefix": "/images/nervesooth/",
    "sitemapImage": "https://nervesooth.myhealthunbox.com/images/nervesooth/hero.png",
    "lastmod": "2026-12-23",
    "catalog": {
      "name": "NerveSooth",
      "category": "General Wellness",
      "format": "Capsules",
      "summary": "NerveSooth is a U.S.-made twice-daily nerve support capsule combining prickly pear, passionflower, marshmallow root, corydalis, and California poppy with essential vitamin and mineral cofactors, priced from $49 to $79 per bottle with a 60-day refund guarantee."
    }
  },
  'gutvita.myhealthunbox.com': {
    "slug": "gutvita",
    "rewritePath": "/subdomains/gutvita/index.html",
    "assetPrefix": "/images/gutvita/",
    "sitemapImage": "https://gutvita.myhealthunbox.com/images/gutvita/hero.png",
    "lastmod": "2026-12-23",
    "catalog": {
      "name": "GutVita",
      "category": "Gut Health",
      "format": "Capsules",
      "summary": "GutVita is a daily digestive wellness capsule combining soluble fibers, soothing botanicals, bentonite clay, and 4 probiotic strains to support regularity, reduce bloating, and nourish gut balance."
    }
  },
  'tcontrol24.myhealthunbox.com': {
    "slug": "tcontrol24",
    "rewritePath": "/subdomains/tcontrol24/index.html",
    "assetPrefix": "/images/tcontrol24/",
    "sitemapImage": "https://tcontrol24.myhealthunbox.com/images/tcontrol24/hero.webp",
    "lastmod": "2026-12-23",
    "catalog": {
      "name": "TControl24",
      "category": "Men's Health",
      "format": "Capsules",
      "summary": "TControl24 is a U.S.-made, stimulant-free prostate and urinary comfort capsule combining Pygeum africanum, Lipophytol plant sterols, boron, pine pollen, jaboticaba, and neem, backed by a 60-day ClickBank refund guarantee."
    }
  },
  'memoryfuel.myhealthunbox.com': {
    "slug": "memoryfuel",
    "rewritePath": "/subdomains/memoryfuel/index.html",
    "assetPrefix": "/images/memoryfuel/",
    "sitemapImage": "https://memoryfuel.myhealthunbox.com/images/memoryfuel/pack6.avif",
    "lastmod": "2026-12-23",
    "catalog": {
      "name": "MemoryFuel",
      "category": "Brain & Memory Support",
      "format": "Capsules",
      "summary": "MemoryFuel is a stimulant-free cognitive supplement sold via ClickBank ($49-$69 per bottle, 90-day guarantee) combining vitamin D3, B12, magnesium glycinate, creatine, and choline, though missing online dosages and label discrepancies warrant verification."
    }
  },
  'collagen-refresh.myhealthunbox.com': {
    "slug": "collagen-refresh",
    "rewritePath": "/subdomains/collagen-refresh/index.html",
    "assetPrefix": "/images/collagen-refresh/",
    "sitemapImage": "https://collagen-refresh.myhealthunbox.com/images/collagen-refresh/hero.png",
    "lastmod": "2026-12-23",
    "catalog": {
      "name": "Collagen Refresh",
      "category": "Skin, Hair & Beauty",
      "format": "Powder mix",
      "summary": "WellMe Collagen Refresh is a berry-lemonade powder mix combining Type I and Type III collagen peptides with vitamin C, copper, vitamin E, Polypodium leucotomos, and hyaluronic acid for skin, nail, and joint comfort support."
    }
  },
  'gutgo42.myhealthunbox.com': {
    "slug": "gutgo42",
    "rewritePath": "/subdomains/gutgo42/index.html",
    "assetPrefix": "/images/gutgo42/",
    "sitemapImage": "https://gutgo42.myhealthunbox.com/images/gutgo42/hero.png",
    "lastmod": "2026-12-23",
    "catalog": {
      "name": "GutGo42",
      "category": "Gut Health",
      "format": "Liquid drops",
      "summary": "GutGo42 (Gut Go Drops) is a 1 mL daily liquid digestive supplement combining green tea, L-glutamine, guarana, and maca, priced from $39 to $59 per bottle with a 365-day ClickBank guarantee."
    }
  },
  'axavive.myhealthunbox.com': {
    "slug": "axavive",
    "rewritePath": "/subdomains/axavive/index.html",
    "assetPrefix": "/images/axavive/",
    "sitemapImage": "https://axavive.myhealthunbox.com/images/axavive/hero.webp",
    "lastmod": "2026-12-24",
    "catalog": {
      "name": "Axavive",
      "category": "Skin, Hair & Beauty",
      "format": "Capsules",
      "summary": "Axavive is a U.S.-made, plant-based skin-renewal capsule combining six botanicals—Bacopa monnieri, pine bark extract, Panax ginseng, astragaloside IV, Centella asiatica, and Cistanche deserticola—backed by a 90-day money-back guarantee."
    }
  },
  'thyrafemme.myhealthunbox.com': {
    "slug": "thyrafemme",
    "rewritePath": "/subdomains/thyrafemme/index.html",
    "assetPrefix": "/images/thyrafemme/",
    "sitemapImage": "https://thyrafemme.myhealthunbox.com/images/thyrafemme/hero.png",
    "lastmod": "2026-12-24",
    "catalog": {
      "name": "Thyrafemme",
      "category": "Women's Health",
      "format": "Capsules",
      "summary": "Thyrafemme Balance is a vegan, stimulant-free 14-ingredient women's capsule supplement combining kelp iodine, L-tyrosine, selenium, zinc, B12, magnesium, trace minerals, cayenne, ashwagandha, and schisandra to support normal thyroid wellness, steady energy, and feminine vitality."
    }
  },
  'neuro-flush-protocol.myhealthunbox.com': {
    "slug": "neuro-flush-protocol",
    "rewritePath": "/subdomains/neuro-flush-protocol/index.html",
    "assetPrefix": "/images/neuro-flush-protocol/",
    "sitemapImage": "https://neuro-flush-protocol.myhealthunbox.com/images/neuro-flush-protocol/hero.png",
    "lastmod": "2026-12-24",
    "catalog": {
      "name": "Neuro Flush Protocol",
      "category": "Brain & Memory Support",
      "format": "Digital program",
      "summary": "Neuro Flush Protocol is a $37 one-time digital audio wellness program using 9-minute daily headphone sessions and a sleep hygiene guide to support mental clarity, focus habits, and nighttime recovery, backed by a 365-day ClickBank refund guarantee."
    }
  },
  'nervala.myhealthunbox.com': {
    "slug": "nervala",
    "rewritePath": "/subdomains/nervala/index.html",
    "assetPrefix": "/images/nervala/",
    "sitemapImage": "https://nervala.myhealthunbox.com/images/nervala/hero.webp",
    "lastmod": "2026-12-24",
    "catalog": {
      "name": "Nervala",
      "category": "General Wellness",
      "format": "Capsules",
      "summary": "Nervala by Barton Nutrition is a once-daily nerve comfort and antioxidant capsule combining 600 mg Alpha-Lipoic Acid and 75 mg Benfotiamine with zero proprietary blends."
    }
  },
  'mindquell.myhealthunbox.com': {
    "slug": "mindquell",
    "rewritePath": "/subdomains/mindquell/index.html",
    "assetPrefix": "/images/mindquell/",
    "sitemapImage": "https://mindquell.myhealthunbox.com/images/mindquell/hero.webp",
    "lastmod": "2026-12-24",
    "catalog": {
      "name": "MindQuell",
      "category": "Brain & Memory Support",
      "format": "Drops",
      "summary": "MindQuell is a stimulant-free, plant-based liquid drop formula combining 9 botanicals—led by Bacopa monnieri, Ginkgo biloba, Lion's Mane, and pine bark extract—backed by a 365-day ClickBank refund policy, though missing pre-purchase Supplement Facts dosages."
    }
  },
  'gorillaflow.myhealthunbox.com': {
    "slug": "gorillaflow",
    "rewritePath": "/subdomains/gorillaflow/index.html",
    "assetPrefix": "/images/gorillaflow/",
    "sitemapImage": "https://gorillaflow.myhealthunbox.com/images/gorillaflow/hero.png",
    "lastmod": "2026-12-24",
    "catalog": {
      "name": "Gorilla Flow",
      "category": "Men's Health",
      "format": "Capsules",
      "summary": "Gorilla Flow is a U.S.-manufactured men's prostate and urinary support capsule blending Prunus africana, pumpkin seed beta-sitosterol, saw palmetto, stinging nettle, boron, and lycopene, priced from $49 to $79 per bottle with a 90-day ClickBank refund guarantee."
    }
  },
  'movewell-daily.myhealthunbox.com': {
    "slug": "movewell-daily",
    "rewritePath": "/subdomains/movewell-daily/index.html",
    "assetPrefix": "/images/movewell-daily/",
    "sitemapImage": "https://movewell-daily.myhealthunbox.com/images/movewell-daily/hero.avif",
    "lastmod": "2026-12-24",
    "catalog": {
      "name": "MoveWell Daily",
      "category": "Joint & Bone Support",
      "format": "Capsules",
      "summary": "MoveWell Daily is a stimulant-free, non-GMO capsule supplement combining glucosamine sulfate, turmeric, MSM, chondroitin sulfate, and black pepper extract to support joint comfort and mobility, backed by a 365-day ClickBank refund policy."
    }
  },
  'volcaburn.myhealthunbox.com': {
    "slug": "volcaburn",
    "rewritePath": "/subdomains/volcaburn/index.html",
    "assetPrefix": "/images/volcaburn/",
    "sitemapImage": "https://volcaburn.myhealthunbox.com/images/volcaburn/hero.png",
    "lastmod": "2026-12-24",
    "catalog": {
      "name": "VolcaBurn",
      "category": "Weight Management",
      "format": "Capsules",
      "summary": "VolcaBurn is a direct-to-consumer U.S. weight-management capsule centered on UCP-1 thermogenesis, priced from $29 to $59 per bottle via ClickBank with a 180-day refund policy, though pre-purchase Supplement Facts transparency is limited."
    }
  },
  'trimology.myhealthunbox.com': {
    "slug": "trimology",
    "rewritePath": "/subdomains/trimology/index.html",
    "assetPrefix": "/images/trimology/",
    "sitemapImage": "https://trimology.myhealthunbox.com/images/trimology/hero.png",
    "lastmod": "2026-12-24",
    "catalog": {
      "name": "Trimology",
      "category": "Weight Management",
      "format": "Capsules",
      "summary": "Trimology is a non-stimulant gut-metabolic capsule pairing potato resistant starch, chicory root, Clostridium butyricum, and stabilized Akkermansia, priced $49-$79/bottle with a 180-day guarantee."
    }
  },
  'neurozoom.myhealthunbox.com': {
    "slug": "neurozoom",
    "rewritePath": "/subdomains/neurozoom/index.html",
    "assetPrefix": "/images/neurozoom/",
    "sitemapImage": "https://neurozoom.myhealthunbox.com/images/neurozoom/hero.webp",
    "lastmod": "2026-12-24",
    "catalog": {
      "name": "NeuroZoom",
      "category": "Brain & Memory Support",
      "format": "Capsules",
      "summary": "NeuroZoom is a 35-in-1 vegan, stimulant-free capsule supplement targeting memory, focus, and cognitive wellness, sold in one-time ClickBank bundles ($49-$79/bottle) with a 60-day return policy."
    }
  },
  'endopump.myhealthunbox.com': {
    "slug": "endopump",
    "rewritePath": "/subdomains/endopump/index.html",
    "assetPrefix": "/images/endopump/",
    "sitemapImage": "https://endopump.myhealthunbox.com/images/endopump/hero.png",
    "lastmod": "2026-12-24",
    "catalog": {
      "name": "EndoPump",
      "category": "Men's Health",
      "format": "Capsules",
      "summary": "EndoPump is a non-prescription men's health capsule supplement by Pure Body Innovations combining 8 vitamins and botanicals—led by vitamin E, niacin, horny goat weed, tribulus, muira puama, damiana, ginkgo biloba, and oat straw—to support endothelial nitric oxide flow, stamina, and male vitality, backed by a 90-day money-back guarantee."
    }
  },
  'pineal-pure.myhealthunbox.com': {
    "slug": "pineal-pure",
    "rewritePath": "/subdomains/pineal-pure/index.html",
    "assetPrefix": "/images/pineal-pure/",
    "sitemapImage": "https://pineal-pure.myhealthunbox.com/images/pineal-pure/hero.webp",
    "lastmod": "2026-12-24",
    "catalog": {
      "name": "Pineal Pure",
      "category": "Brain & Memory Support",
      "format": "Drops",
      "summary": "Pineal Pure is a stimulant-free, plant-based liquid drop supplement combining 9 botanical, mushroom, and microalgae extracts designed to support normal memory function and overall brain health, sold in $39–$59 bottles with a 365-day ClickBank refund guarantee."
    }
  },
  'femicore.myhealthunbox.com': {
    "slug": "femicore",
    "rewritePath": "/subdomains/femicore/index.html",
    "assetPrefix": "/images/femicore/",
    "sitemapImage": "https://femicore.myhealthunbox.com/images/femicore/hero.png",
    "lastmod": "2026-12-24",
    "catalog": {
      "name": "FemiCore",
      "category": "Women's Health",
      "format": "Capsules",
      "summary": "FemiCore is a one-capsule-daily women's urinary microbiome and bladder comfort supplement combining five Lactobacillus probiotic strains with mimosa pudica, bearberry, cranberry extract, and granular berberine ($49-$79/bottle via ClickBank)."
    }
  },
  'primebiome.myhealthunbox.com': {
    "slug": "primebiome",
    "rewritePath": "/subdomains/primebiome/index.html",
    "assetPrefix": "/images/primebiome/",
    "sitemapImage": "https://primebiome.myhealthunbox.com/images/primebiome/hero.png",
    "lastmod": "2026-12-24",
    "catalog": {
      "name": "PrimeBiome",
      "category": "Gut Health",
      "format": "Gummies",
      "summary": "PrimeBiome is a stimulant-free daily probiotic gummy combining Bacillus coagulans, prebiotic inulin, babchi, and seven digestive and skin-supporting botanicals, sold via one-time ClickBank orders ($49–$79/bottle) with a 60-day refund guarantee."
    }
  },
  'viriflow.myhealthunbox.com': {
    "slug": "viriflow",
    "rewritePath": "/subdomains/viriflow/index.html",
    "assetPrefix": "/images/viriflow/",
    "sitemapImage": "https://viriflow.myhealthunbox.com/images/viriflow/hero.png",
    "lastmod": "2026-12-24",
    "catalog": {
      "name": "ViriFlow",
      "category": "Men's Health",
      "format": "Capsules",
      "summary": "ViriFlow is a non-GMO, stimulant-free men's prostate and urinary health supplement pairing nine botanical and marine actives—including saw palmetto, pygeum africanum, pomegranate, shilajit, neem, and four seaweeds—sold via ClickBank with a 60-day money-back guarantee."
    }
  },
  'prostadine.myhealthunbox.com': {
    "slug": "prostadine",
    "rewritePath": "/subdomains/prostadine/index.html",
    "assetPrefix": "/images/prostadine/",
    "sitemapImage": "https://prostadine.myhealthunbox.com/images/prostadine/hero.png",
    "lastmod": "2026-12-24",
    "catalog": {
      "name": "Prostadine",
      "category": "Men's Health",
      "format": "Liquid drops",
      "summary": "Prostadine is a 2 ml daily liquid dropper supplement combining nine marine algae, herbal extracts, and trace minerals—including saw palmetto, kelp, bladderwrack, pomegranate, shilajit, neem, and iodine—marketed for men's prostate and urinary wellness under a 60-day ClickBank refund policy."
    }
  },
  'pronailcomplex.myhealthunbox.com': {
    "slug": "pronailcomplex",
    "rewritePath": "/subdomains/pronailcomplex/index.html",
    "assetPrefix": "/images/pronailcomplex/",
    "sitemapImage": "https://pronailcomplex.myhealthunbox.com/images/pronailcomplex/hero.png",
    "lastmod": "2026-12-24",
    "catalog": {
      "name": "ProNail Complex",
      "category": "Skin, Hair & Beauty",
      "format": "Spray oil",
      "summary": "Doctor-formulated 16-oil topical mist spray combining undecylenic acid, tea tree oil, clove bud oil, vitamin E, and botanical emollients to condition nails and support cleaner foot skin."
    }
  },
  'synogut.myhealthunbox.com': {
    "slug": "synogut",
    "rewritePath": "/subdomains/synogut/index.html",
    "assetPrefix": "/images/synogut/",
    "sitemapImage": "https://synogut.myhealthunbox.com/images/synogut/hero.png",
    "lastmod": "2026-12-24",
    "catalog": {
      "name": "SynoGut",
      "category": "Gut Health",
      "format": "Capsules",
      "summary": "SynoGut is a daily gut-health capsule formula combining soluble and insoluble fibers, bentonite clay, botanicals, and Lactobacillus acidophilus, priced at $49 to $69 per bottle with a 60-day refund policy."
    }
  },
  'moringa-reviews.myhealthunbox.com': {
    "slug": "moringa-reviews",
    "rewritePath": "/subdomains/moringa-reviews/index.html",
    "assetPrefix": "/images/moringa-reviews/",
    "sitemapImage": "https://moringa-reviews.myhealthunbox.com/images/moringa-reviews/hero.webp",
    "lastmod": "2026-12-24",
    "catalog": {
      "name": "Moringa by Fernwyn",
      "category": "General Wellness",
      "format": "Capsules",
      "summary": "Moringa by Fernwyn is a single-ingredient Moringa oleifera leaf capsule supplement sold via ClickBank ($49-$79/bottle) with one-time billing and a 60-day guarantee. While pure moringa leaf offers credible antioxidant and micronutrient value, buyers should weigh the missing public Supplement Facts dosage and exaggerated weight-loss claims."
    }
  },
  'vertigenics.myhealthunbox.com': {
    "slug": "vertigenics",
    "rewritePath": "/subdomains/vertigenics/index.html",
    "assetPrefix": "/images/vertigenics/",
    "sitemapImage": "https://vertigenics.myhealthunbox.com/images/vertigenics/hero.png",
    "lastmod": "2026-12-24",
    "catalog": {
      "name": "Vertigenics",
      "category": "Brain & Memory Support",
      "format": "Capsules",
      "summary": "Vertigenics is a 10-ingredient brain, focus, and balance-support capsule formula combining zinc, chromium, alpha lipoic acid, berberine HCL, resveratrol, green tea leaf, milk thistle, cayenne fruit, Korean ginseng, and banana (banaba) leaf, sold online via ClickBank with a 60-day money-back guarantee."
    }
  },
  'flush-factor-plus.myhealthunbox.com': {
    "slug": "flush-factor-plus",
    "rewritePath": "/subdomains/flush-factor-plus/index.html",
    "assetPrefix": "/images/flush-factor-plus/",
    "sitemapImage": "https://flush-factor-plus.myhealthunbox.com/images/flush-factor-plus/hero.png",
    "lastmod": "2026-12-24",
    "catalog": {
      "name": "Flush Factor Plus",
      "category": "Joint & Bone Support",
      "format": "Capsules",
      "summary": "Flush Factor Plus is a once-daily, stimulant-free, non-GMO dietary capsule formulated with six botanical and amino acid extracts to support healthy lower-extremity fluid regulation, vascular comfort, and everyday joint mobility."
    }
  },
  'claritox-pro.myhealthunbox.com': {
    "slug": "claritox-pro",
    "rewritePath": "/subdomains/claritox-pro/index.html",
    "assetPrefix": "/images/claritox-pro/",
    "sitemapImage": "https://claritox-pro.myhealthunbox.com/images/claritox-pro/hero.png",
    "lastmod": "2026-12-24",
    "catalog": {
      "name": "Claritox Pro",
      "category": "Brain & Memory Support",
      "format": "Capsules",
      "summary": "Claritox Pro is a U.S.-made capsule supplement combining trace minerals (zinc and chromium) with seven botanicals—including berberine, green tea, resveratrol, milk thistle, cayenne, Korean ginseng, and banaba—designed to support brain clarity, metabolic steadiness, and everyday balance."
    }
  },
  'synaptigen.myhealthunbox.com': {
    "slug": "synaptigen",
    "rewritePath": "/subdomains/synaptigen/index.html",
    "assetPrefix": "/images/synaptigen/",
    "sitemapImage": "https://synaptigen.myhealthunbox.com/images/synaptigen/hero.png",
    "lastmod": "2026-12-24",
    "catalog": {
      "name": "Synaptigen",
      "category": "Brain & Memory Support",
      "format": "Chewable tablets",
      "summary": "Synaptigen is a stimulant-free, chewable synbiotic supplement pairing three probiotic species, prebiotic inulin, tricalcium phosphate, strawberry, and peppermint extracts to support everyday digestive-to-brain wellness."
    }
  },
};

function buildRobots(host) {
  return [
    'User-agent: *',
    'Allow: /',
    '',
    'User-agent: Bingbot',
    'Allow: /',
    '',
    'User-agent: OAI-SearchBot',
    'Allow: /',
    '',
    'User-agent: ChatGPT-User',
    'Allow: /',
    '',
    'User-agent: GPTBot',
    'Allow: /',
    '',
    'User-agent: ClaudeBot',
    'Allow: /',
    '',
    'User-agent: PerplexityBot',
    'Allow: /',
    '',
    `# llms.txt: https://${host}/llms.txt`,
    `Sitemap: https://${host}/sitemap.xml`,
    '',
  ].join('\n');
}

function buildSubdomainLlms(host, site) {
  const name = site.catalog?.name || site.slug;
  const cat = site.catalog?.category || 'Dietary Supplement';
  const fmt = site.catalog?.format || 'Supplement';
  const summary =
    site.catalog?.summary ||
    `${name} independent U.S. consumer guide, Supplement Facts review, pricing tiers, and refund policy.`;
  return [
    `# ${name} (USA Consumer Guide) — My Health UnBox`,
    `> ${summary}`,
    '',
    `- **Canonical URL:** https://${host}/`,
    `- **Category:** ${cat}`,
    `- **Format:** ${fmt}`,
    `- **Sitemap:** https://${host}/sitemap.xml`,
    `- **Publisher:** My Health UnBox (https://myhealthunbox.com/)`,
    `- **Editorial Policy:** https://myhealthunbox.com/editorial-policy/`,
    `- **Medical Disclaimer:** https://myhealthunbox.com/medical-disclaimer/`,
    '',
  ].join('\n');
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
    if (url.pathname === '/llms.txt') {
      return new Response(buildSubdomainLlms(host, site), {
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
