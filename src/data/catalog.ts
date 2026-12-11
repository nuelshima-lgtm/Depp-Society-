import type {
  FilmProject,
  NewsArticle,
  Product,
  SeasonalCampaignData,
  SiteConfigData,
  SpecialEventPackage,
  UpcomingEventItem,
} from '../types/domain';

export const IMAGES = {
  hero: '/src/assets/images/hero_depp_society_1796984841794.jpg',
  rum: '/src/assets/images/three_hearts_rum_bottle_1796984841051.jpg',
  vampires: '/src/assets/images/hollywood_vampires_stage_1796984843266.jpg',
  bunnyman: '/src/assets/images/bunnyman_art_gallery_1796984842901.jpg',
  jewellery: '/src/assets/images/sterling_silver_jewellery_1796984842992.jpg',
  christmas: '/src/assets/images/christmas_gala_campaign_1796984842860.jpg',
};

export const DEFAULT_SITE_CONFIG: SiteConfigData = {
  meetAndGreetHourlyRate: 346,
  membershipFee: 3750,
  recurringMonthlyAmount: 0,
  recurringDisclosed: false,
  renewalFrequency: 'Monthly',
  charityPurpose:
    'VIP members are expected to contribute an additional monthly charity pledge above the required membership fee. Charity recipients and payment destinations are verified and disclosed by management before collection.',
  verifiedCharityRecipient: 'Pending Management Verification & Disclosure',
  charityVerified: false,
  exclusiveBenefits: [
    'Special access, subject to authorization and availability',
    'Exclusive membership privileges and curated editorial dispatches',
    'Free entry to eligible shows, subject to verified arrangements',
    'Official Depp Society membership card, where authorized',
    'Branded Depp Society membership T-shirt',
    'Recognition as a verified club member at eligible events',
  ],
  membershipTerms: [
    'MEMBERSHIP FEE: Applicants are required to pay a membership fee of $3,750.',
    'RENEWAL TERMS: Membership renews automatically each month unless cancelled, subject to clear disclosure of the actual recurring charge.',
    'CANCELLATION POLICY: Members must have a clear cancellation process and policy explaining how cancellation works.',
    'EXCLUSIVE BENEFITS: Members enjoy special perks and exclusive access.',
    'CHARITY FEE: VIP members are expected to contribute a monthly charity fee as part of membership, with the additional monthly pledge amount clearly specified.',
  ],
};

export const HOURLY_PRICING_TABLE = Array.from({ length: 24 }, (_, idx) => {
  const hours = idx + 1;
  return {
    hours,
    total: hours * 346,
    extendedReview: hours === 24,
  };
});

export const SPECIAL_EVENT_PACKAGES: SpecialEventPackage[] = [
  {
    id: 'private-dinner-party',
    title: 'Private Dinner Party',
    price: 26000,
    tierType: 'Supplied Fixed Price',
    durationSummary: 'Curated Evening Engagement',
    description:
      'Intimate private dining appearance request with formal hospitality coordination, itinerary sign-off, and security briefing.',
    requirementsSummary:
      'Client must propose and cover approved private accommodation, secure ground/air transfers, and venue privacy clearance.',
  },
  {
    id: 'private-show',
    title: 'Private Show',
    price: 50000,
    tierType: 'Supplied Fixed Price',
    durationSummary: 'Private Performance / Gala Headline',
    description:
      'Dedicated private live showcase or bespoke musical/stage appearance subject to full production riders and management approval.',
    requirementsSummary:
      'Requires verified venue technical rider, private security perimeter, and pre-approved travel & hospitality logistics.',
  },
  {
    id: 'wedding-appearance',
    title: 'Wedding Appearance',
    price: 34000,
    tierType: 'Supplied Fixed Price',
    durationSummary: 'Ceremony or Reception Guest Appearance',
    description:
      'Private celebratory guest appearance request for milestone wedding receptions, coordinated under strict NDA and schedule control.',
    requirementsSummary:
      'Overnight private accommodation and secure arrival/departure transfers arranged and funded by host upon written instruction.',
  },
  {
    id: 'corporate-special-appearance',
    title: 'Corporate Special Appearance',
    price: 45000,
    tierType: 'Proposed Starting Price',
    durationSummary: 'Executive Keynote or Brand Evening',
    description:
      'Proposed starting fee for select private corporate summits, film panels, or cultural patronage events pending management approval.',
    requirementsSummary: 'Subject to brand conflict review, formal contract, and approved travel arrangements.',
  },
  {
    id: 'private-reception',
    title: 'Private Reception',
    price: 18000,
    tierType: 'Proposed Starting Price',
    durationSummary: 'Cocktail & Salon Reception',
    description:
      'Proposed starting fee for private gallery receptions, wine & spirits tastings, or cultural salon evenings pending management review.',
    requirementsSummary: 'Includes security clearance, guest-list vetting, and approved transport.',
  },
  {
    id: 'charity-gala-appearance',
    title: 'Charity Gala Appearance',
    price: 30000,
    tierType: 'Proposed Starting Price',
    durationSummary: 'Philanthropic Benefit Evening',
    description:
      'Proposed starting fee for registered 501(c)(3) or verified international philanthropic galas pending foundation vetting.',
    requirementsSummary: 'Requires charity registration verification, travel underwriting, and written itinerary sign-off.',
  },
  {
    id: 'exclusive-birthday-celebration',
    title: 'Exclusive Birthday Celebration',
    price: 25000,
    tierType: 'Proposed Starting Price',
    durationSummary: 'Private Milestone Gathering',
    description:
      'Proposed starting fee for intimate milestone birthday celebrations pending management clearance and schedule availability.',
    requirementsSummary: 'Private venue privacy protocols and approved travel & accommodation required.',
  },
  {
    id: 'private-fan-gathering',
    title: 'Private Fan Gathering',
    price: 20000,
    tierType: 'Proposed Starting Price',
    durationSummary: 'Verified Collector & Patron Salon',
    description:
      'Proposed starting fee for curated collector circles or vetted society member gatherings pending authorization.',
    requirementsSummary: 'All attendees vetted in advance; host covers approved logistics and venue security.',
  },
  {
    id: 'virtual-fan-experience',
    title: 'Virtual Fan Experience',
    price: 7500,
    tierType: 'Proposed Starting Price',
    durationSummary: 'Private Broadcast / Digital Session',
    description:
      'Proposed starting fee for live moderated private video appearances or remote Q&A sessions pending management approval.',
    requirementsSummary: 'No physical travel required; requires encrypted broadcast link and pre-approved moderation outline.',
  },
];

export const INITIAL_SEASONAL_CAMPAIGNS: SeasonalCampaignData[] = [
  {
    id: 'christmas-2026',
    slug: 'christmas-2026',
    season: 'Christmas',
    title: 'CHRISTMAS MEET & GREET EXPERIENCE 2026',
    headline: 'MAKE THIS CHRISTMAS AN EXPERIENCE TO REMEMBER.',
    message:
      'Discover the opportunity to request a special Meet & Greet experience through Depp Society. Explore available booking durations, review the arrangements, and submit your preferred date for management consideration.',
    startDate: '2026-11-15',
    endDate: '2026-12-31',
    hourlyRate: 346,
    status: 'Active',
    bannerTheme: 'Winter Gold & Velvet Burgundy',
    image: IMAGES.christmas,
  },
  {
    id: 'new-year-2027',
    slug: 'new-year-2027',
    season: "New Year's",
    title: 'NEW YEAR ENCORE EXPERIENCE 2027',
    headline: 'WELCOME THE NEW YEAR IN TIMELESS HOLLYWOOD STYLE.',
    message:
      'Submit early New Year request windows for private receptions and hourly Meet & Greet considerations. All dates remain subject to availability and written management authorization.',
    startDate: '2027-01-01',
    endDate: '2027-01-20',
    hourlyRate: 346,
    status: 'Scheduled',
    bannerTheme: 'Midnight Champagne & Brass',
    image: IMAGES.hero,
  },
  {
    id: 'valentines-2027',
    slug: 'valentines-2027',
    season: "Valentine's Day",
    title: "VALENTINE'S SALON REQUESTS",
    headline: 'AN INTIMATE EVENING OF ART, MUSIC & CINEMA.',
    message:
      'Curated February hospitality requests featuring private dining proposals and standard hourly bookings, reviewed individually by management.',
    startDate: '2027-02-01',
    endDate: '2027-02-18',
    hourlyRate: 346,
    status: 'Scheduled',
    bannerTheme: 'Deep Burgundy & Ivory',
    image: IMAGES.christmas,
  },
  {
    id: 'easter-spring-2027',
    slug: 'easter-spring-2027',
    season: 'Easter & Spring',
    title: 'SPRING EXHIBITION & PATRON SEASON',
    headline: 'CURATED SPRING GATHERINGS & PRIVATE PREVIEWS.',
    message:
      'Spring availability windows for gallery evenings, Easter weekend requests, and hourly Meet & Greet submissions.',
    startDate: '2027-03-20',
    endDate: '2027-05-31',
    hourlyRate: 346,
    status: 'Scheduled',
    bannerTheme: 'Warm Limestone & Gold',
    image: IMAGES.bunnyman,
  },
  {
    id: 'summer-tour-2027',
    slug: 'summer-tour-2027',
    season: 'Summer',
    title: 'SUMMER STAGE & RIVIERA SEASON',
    headline: 'SUMMER NIGHTS, LIVE SOUND & PRIVATE RECEPTIONS.',
    message:
      'Explore summer festival hospitality windows and private booking durations subject to tour routing and management confirmation.',
    startDate: '2027-06-01',
    endDate: '2027-08-31',
    hourlyRate: 346,
    status: 'Scheduled',
    bannerTheme: 'Stage Crimson & Charcoal',
    image: IMAGES.vampires,
  },
  {
    id: 'halloween-2027',
    slug: 'halloween-2027',
    season: 'Halloween',
    title: 'GOTHIC CINEMA & HALLOWEEN MASQUERADE',
    headline: 'CELEBRATE THE ICONIC GOTHIC LEGACY THIS OCTOBER.',
    message:
      'Request an autumn masquerade appearance or hourly booking window. Subject to schedule verification and approved travel logistics.',
    startDate: '2027-10-01',
    endDate: '2027-11-02',
    hourlyRate: 346,
    status: 'Scheduled',
    bannerTheme: 'Obsidian & Antique Silver',
    image: IMAGES.jewellery,
  },
  {
    id: 'thanksgiving-2027',
    slug: 'thanksgiving-2027',
    season: 'Thanksgiving',
    title: 'AUTUMN GRATITUDE & CHARITY SEASON',
    headline: 'PHILANTHROPIC EVENINGS & PRIVATE HARVEST GATHERINGS.',
    message:
      'November charity gala inquiries and family-milestone appearance requests reviewed with full itinerary disclosure.',
    startDate: '2027-11-03',
    endDate: '2027-11-28',
    hourlyRate: 346,
    status: 'Scheduled',
    bannerTheme: 'Aged Oak & Amber',
    image: IMAGES.rum,
  },
];

export const PRODUCTS: Product[] = [
  // THREE HEARTS RUM (Verified 700ml, $69.99 single, $209.97 3-pack, $419.94 6-pack)
  {
    id: 'thr-single-700',
    sku: 'THR-FE-700',
    name: 'Three Hearts Rum — First Edition (700ml)',
    category: 'Three Hearts Rum',
    price: 69.99,
    currency: 'USD',
    availability: 'Authorized Partner Link',
    image: IMAGES.rum,
    shortDescription: '7-Year Caribbean rum finished in ex-Cognac barrels; bespoke sculptural bottle (40% ABV).',
    description:
      'Co-founded by Johnny Depp and Bobby DeLeon, the First Edition blends Caribbean rums aged five years in ex-bourbon casks with a hint of Oloroso sherry and two additional years in ex-Cognac barrels. The bespoke 700ml sculptural glass bottle features signature tattoo symbolism and the base motto "No fear, no malice, no envy."',
    authenticityNote:
      'Verified official release via Three Hearts Rum (threehearts.com) and licensed spirits retailers. Direct alcohol fulfillment requires 21+ age verification, adult signature on delivery, and compliance with destination shipping laws.',
    authorizedSeller: 'Three Hearts Official Store (threehearts.com) / Wooden Cork',
    externalPurchaseUrl: 'https://threehearts.com',
    requiresAge21: true,
    specs: [
      { label: 'Bottle Size', value: '700 ml' },
      { label: 'ABV', value: '40% (80 Proof)' },
      { label: 'Maturation', value: '5 yrs Ex-Bourbon/Oloroso + 2 yrs Ex-Cognac' },
      { label: 'Legal Requirement', value: '21+ Adult Signature Required' },
    ],
  },
  {
    id: 'thr-bundle-3',
    sku: 'THR-FE-3PK',
    name: 'Three Hearts Rum — "Share Your 3 Hearts" 3-Bottle Bundle',
    category: 'Three Hearts Rum',
    price: 209.97,
    currency: 'USD',
    availability: 'Authorized Partner Link',
    image: IMAGES.rum,
    shortDescription: 'Three 700ml First Edition bottles curated for gifting and collector cellars.',
    description:
      'Official three-bottle presentation of Three Hearts First Edition 7-Year Caribbean Rum. Each bottle carries the removable bracelet-style neck charm and sculpted relief emblem.',
    authenticityNote:
      'Verified retail bundle price ($209.97 USD) per official release at threehearts.com. Ships strictly to eligible jurisdictions with verified 21+ recipient.',
    authorizedSeller: 'Three Hearts Official Store (threehearts.com)',
    externalPurchaseUrl: 'https://threehearts.com',
    requiresAge21: true,
    specs: [
      { label: 'Contents', value: '3 x 700 ml Bottles' },
      { label: 'ABV', value: '40% (80 Proof)' },
      { label: 'Edition', value: 'First Edition Release' },
      { label: 'Compliance', value: 'Licensed Carrier · 21+ Signature' },
    ],
  },
  {
    id: 'thr-case-6',
    sku: 'THR-FE-6PK',
    name: 'Three Hearts Rum — 6-Bottle Wooden Shipper Case',
    category: 'Three Hearts Rum',
    price: 419.94,
    currency: 'USD',
    availability: 'Authorized Partner Link',
    image: IMAGES.rum,
    shortDescription: 'Six 700ml bottles housed in the official custom wooden shipper crate.',
    description:
      'Complete collector case containing six 700ml First Edition bottles packed in a branded custom wooden shipper box designed for private cellars and hospitality tastings.',
    authenticityNote:
      'Verified official 6-bottle case pricing ($419.94 USD) via threehearts.com. Regional alcohol shipping restrictions apply.',
    authorizedSeller: 'Three Hearts Official Store (threehearts.com)',
    externalPurchaseUrl: 'https://threehearts.com',
    requiresAge21: true,
    specs: [
      { label: 'Contents', value: '6 x 700 ml Bottles' },
      { label: 'Packaging', value: 'Custom Wooden Shipper Crate' },
      { label: 'Origin', value: 'Caribbean Blend · Cognac Finish' },
      { label: 'Compliance', value: '21+ Verification Mandatory' },
    ],
  },

  // HOLLYWOOD VAMPIRES
  {
    id: 'hv-bat-tee',
    sku: 'HV-TEE-BAT',
    name: 'Hollywood Vampires — Official Bat Crest T-Shirt',
    category: 'Hollywood Vampires',
    price: 35.0,
    currency: 'USD',
    availability: 'In Stock',
    image: IMAGES.vampires,
    shortDescription: 'Official band heavyweight cotton tee featuring the classic winged Vampires crest.',
    description:
      'Official Hollywood Vampires merch tee crafted from 100% combed ring-spun black cotton with distressed antique ivory & crimson crest artwork.',
    authenticityNote: 'Verified official band merchandise pricing ($35.00 USD) consistent with store.hollywoodvampires.com and Rockabilia.',
    authorizedSeller: 'Hollywood Vampires Official Store / Licensed Merch Partners',
    externalPurchaseUrl: 'https://store.hollywoodvampires.com',
    variants: ['S', 'M', 'L', 'XL', 'XXL'],
    specs: [
      { label: 'Material', value: '100% Combed Cotton (190gsm)' },
      { label: 'Print', value: 'Vintage Discharge Screenprint' },
      { label: 'Fit', value: 'Unisex Classic Tour Fit' },
    ],
  },
  {
    id: 'hv-crest-hoodie',
    sku: 'HV-HOD-CREST',
    name: 'Hollywood Vampires — Tour Crest Pullover Hoodie',
    category: 'Hollywood Vampires',
    price: 65.0,
    currency: 'USD',
    availability: 'In Stock',
    image: IMAGES.vampires,
    shortDescription: 'Heavyweight fleece pullover hoodie with back tour typography and sleeve insignia.',
    description:
      'Mid-heavyweight brushed fleece pullover featuring front crest embroidery and large archival back print honoring the Hollywood Vampires live rock legacy.',
    authenticityNote: 'Licensed official band outerwear range ($65.00 USD).',
    authorizedSeller: 'Hollywood Vampires Official Store / Impericon',
    externalPurchaseUrl: 'https://store.hollywoodvampires.com',
    variants: ['S', 'M', 'L', 'XL'],
    specs: [
      { label: 'Fabric', value: '80% Cotton / 20% Fleece (380gsm)' },
      { label: 'Finish', value: 'Antique Brass Eyelets & Double Hood' },
    ],
  },
  {
    id: 'hv-rise-vinyl',
    sku: 'HV-LP-RISE',
    name: 'Hollywood Vampires — "Rise" Double Vinyl LP',
    category: 'Hollywood Vampires',
    price: 39.99,
    currency: 'USD',
    availability: 'In Stock',
    image: IMAGES.vampires,
    shortDescription: '2x180g gatefold vinyl edition featuring original studio tracks and guest tributes.',
    description:
      'Gatefold 180-gram double vinyl LP pressing of "Rise" featuring Alice Cooper, Johnny Depp, and Joe Perry alongside Jeff Beck and John Waters appearances.',
    authenticityNote: 'Official earMUSIC / licensed music distributor release.',
    authorizedSeller: 'Official Music Retailers & Band Store',
    specs: [
      { label: 'Format', value: '2 x 12" 180g Gatefold LP' },
      { label: 'Label', value: 'earMUSIC' },
    ],
  },
  {
    id: 'hv-cap-poster',
    sku: 'HV-CAP-CREST',
    name: 'Hollywood Vampires — Embroidered Crest Snapback Cap',
    category: 'Hollywood Vampires',
    price: 30.0,
    currency: 'USD',
    availability: 'In Stock',
    image: IMAGES.vampires,
    shortDescription: 'Structured midnight-black twill cap with raised antique gold crest stitching.',
    description:
      'Six-panel structured wool-blend tour cap finished with metallic-gold embroidered Vampires crest and woven interior label.',
    authenticityNote: 'Licensed tour apparel accessory.',
    authorizedSeller: 'Hollywood Vampires Official Store',
    specs: [
      { label: 'Closure', value: 'Adjustable Brass Strap / Snap' },
      { label: 'Colorway', value: 'Midnight Black & Antique Gold' },
    ],
  },
  {
    id: 'hv-tour-poster',
    sku: 'HV-PST-TOUR',
    name: 'Hollywood Vampires — Live Stage Lithograph Poster',
    category: 'Hollywood Vampires',
    price: 25.0,
    currency: 'USD',
    availability: 'Limited Allocation',
    image: IMAGES.vampires,
    shortDescription: 'Archival 18" x 24" heavyweight matte tour poster.',
    description:
      'High-density pigment poster on 250gsm matte archival stock celebrating the band’s international arena tour.',
    authenticityNote: 'Licensed tour print.',
    authorizedSeller: 'Hollywood Vampires Official Store / Rockabilia',
    specs: [
      { label: 'Dimensions', value: '18" x 24" (45.7 x 61 cm)' },
      { label: 'Paper', value: '250gsm Uncoated Matte' },
    ],
  },

  // JEWELLERY (Clearly distinguishing Official Exhibition Accessory vs Artisan 925 Tribute)
  {
    id: 'jwl-nft-amulet',
    sku: 'JWL-ABOS-PIN',
    name: 'A Bunch Of Stuff — Official Archival Lapel & Pendant Charm',
    category: 'Jewellery',
    price: 145.0,
    currency: 'USD',
    availability: 'Limited Allocation',
    image: IMAGES.jewellery,
    shortDescription: 'Official exhibition collectible charm crafted in antiqued silver-tone brass.',
    description:
      'Authorized commemorative piece inspired by the "A Bunch Of Stuff" exhibition archive, finished with hand-rubbed patina and stamped maker mark.',
    authenticityNote: 'Official exhibition accessory line; distinct from artisan-inspired 925 tribute pieces.',
    authorizedSeller: 'Official Exhibition Merch Desk / Depp Society Vault',
    specs: [
      { label: 'Classification', value: 'Official Exhibition Accessory' },
      { label: 'Finish', value: 'Antiqued Sterling Plate over Brass' },
    ],
  },
  {
    id: 'jwl-skull-925',
    sku: 'JWL-ART-SKULL',
    name: 'Artisan 925 Sterling Silver Gothic Skull Signet Ring',
    category: 'Jewellery',
    price: 240.0,
    currency: 'USD',
    availability: 'In Stock',
    image: IMAGES.jewellery,
    shortDescription: 'Hand-cast solid 925 sterling silver tribute ring with oxidized patina.',
    description:
      'Lost-wax cast in solid 925 sterling silver by independent silversmiths in the bohemian Hollywood ringmaking tradition. Oxidized recesses highlight hand-engraved scroll work.',
    authenticityNote:
      'Transparently listed as independent Artisan 925 Sterling Silver craftsmanship (tribute style — not sold as official celebrity-owned merchandise).',
    authorizedSeller: 'Independent Silversmith Guild via Depp Society',
    variants: ['US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
    specs: [
      { label: 'Classification', value: 'Artisan Tribute Craft (Unofficial)' },
      { label: 'Metal', value: 'Solid .925 Sterling Silver (24g)' },
    ],
  },
  {
    id: 'jwl-emerald-ring',
    sku: 'JWL-ART-EMR',
    name: 'Artisan Emerald-Cut Silver Cross & Filigree Ring',
    category: 'Jewellery',
    price: 295.0,
    currency: 'USD',
    availability: 'In Stock',
    image: IMAGES.jewellery,
    shortDescription: 'Heavyweight 925 silver ring featuring faceted lab-created emerald stone & carved cross.',
    description:
      'Crafted in solid sterling silver with hand-burnished edges and deep baroque cross relief, honoring classic rock-and-cinema signet silhouettes.',
    authenticityNote:
      'Artisan studio jewelry piece inspired by classic Hollywood bohemian style — explicitly labeled as independent artisan work.',
    authorizedSeller: 'Independent Silversmith Guild via Depp Society',
    variants: ['US 8', 'US 9', 'US 10', 'US 11'],
    specs: [
      { label: 'Classification', value: 'Artisan Tribute Craft (Unofficial)' },
      { label: 'Metal', value: 'Solid .925 Sterling Silver' },
    ],
  },
  {
    id: 'jwl-coin-chain',
    sku: 'JWL-ART-CHN',
    name: 'Layered Vintage Coin & Amulet 925 Silver Necklace',
    category: 'Jewellery',
    price: 210.0,
    currency: 'USD',
    availability: 'In Stock',
    image: IMAGES.jewellery,
    shortDescription: 'Three-tier sterling silver curb chain set with stamped antique medallion charms.',
    description:
      'Adjustable 20"–24" solid 925 sterling silver chain designed for layered wear, featuring three individually cast heirloom-style coin pendants.',
    authenticityNote: 'Independent artisan sterling silver collection.',
    authorizedSeller: 'Independent Silversmith Guild via Depp Society',
    specs: [
      { label: 'Classification', value: 'Artisan Tribute Craft (Unofficial)' },
      { label: 'Length', value: '20" / 22" / 24" Multi-Clasp' },
    ],
  },
  {
    id: 'jwl-leather-cuff',
    sku: 'JWL-ART-CUF',
    name: 'Distressed Bridle Leather & Brass Buckle Wrist Cuff',
    category: 'Jewellery',
    price: 125.0,
    currency: 'USD',
    availability: 'In Stock',
    image: IMAGES.jewellery,
    shortDescription: 'Hand-aged full-grain Italian bridle leather strap with solid cast brass hardware.',
    description:
      'Cut from thick 4mm vegetable-tanned bridle leather, hand-distressed and fitted with an antiqued solid brass roller buckle.',
    authenticityNote: 'Independent artisan leathercraft.',
    authorizedSeller: 'Independent Leather Atelier via Depp Society',
    specs: [
      { label: 'Material', value: 'Full-Grain Vegetable-Tanned Leather' },
      { label: 'Hardware', value: 'Antiqued Solid Cast Brass' },
    ],
  },

  // ART COLLECTION (Castle Fine Art — The Bunnyman Genesis & Friends & Heroes)
  {
    id: 'art-bunnyman-origins',
    sku: 'ART-BMG-ORG',
    name: 'The Bunnyman Genesis — "Origins" (Signed Limited Edition)',
    category: 'Art Collection',
    price: 6250.0,
    currency: 'USD',
    availability: 'Limited Allocation',
    image: IMAGES.bunnyman,
    shortDescription: 'Hand-signed silkscreen & archival pigment print with hand-applied gold leaf on 640gsm paper.',
    description:
      'Released through Castle Fine Art, "Origins" introduces the silhouetted guardian figure of The Bunnyman Genesis series. Executed as a silkscreen and archival pigment print enhanced with hand-applied gold leaf, silkscreen varnish, and spot color on heavy 640gsm deckled-edge paper.',
    authenticityNote:
      'Hand-signed by Johnny Depp and emboss-stamped with his personal Bunnyman mark of authenticity. Provenance certificate accompanied via Castle Fine Art archive.',
    authorizedSeller: 'Castle Fine Art / Secondary Authenticated Gallery Desk',
    specs: [
      { label: 'Medium', value: 'Silkscreen, Archival Pigment & Gold Leaf' },
      { label: 'Dimensions', value: 'Approx. 29" x 46" (Framed ~127 x 93 cm)' },
      { label: 'Edition', value: 'Limited Edition of 195, Hand-Signed' },
      { label: 'Paper', value: '640gsm Deckled-Edge Archival Rag' },
    ],
  },
  {
    id: 'art-bunnyman-cosmic',
    sku: 'ART-BMG-CSM',
    name: 'The Bunnyman Genesis — "Cosmic" (Signed Limited Edition)',
    category: 'Art Collection',
    price: 6250.0,
    currency: 'USD',
    availability: 'Limited Allocation',
    image: IMAGES.bunnyman,
    shortDescription: 'Parallel realm silkscreen edition with gold leaf highlights and personal emboss stamp.',
    description:
      'Second realm within The Bunnyman Genesis quartet, exploring cosmic abstraction behind the iconic sentinel silhouette with tactile varnish and gold leaf.',
    authenticityNote: 'Hand-signed & embossed edition of 195 with verifiable gallery provenance.',
    authorizedSeller: 'Castle Fine Art / Secondary Authenticated Gallery Desk',
    specs: [
      { label: 'Medium', value: 'Mixed Media Silkscreen on 640gsm Paper' },
      { label: 'Dimensions', value: 'Approx. 29" x 46" (Framed ~127 x 93 cm)' },
      { label: 'Edition', value: 'Limited Edition of 195, Hand-Signed' },
    ],
  },
  {
    id: 'art-bunnyman-flowers',
    sku: 'ART-BMG-FLW',
    name: 'The Bunnyman Genesis — "Flowers" (Signed Limited Edition)',
    category: 'Art Collection',
    price: 6250.0,
    currency: 'USD',
    availability: 'Limited Allocation',
    image: IMAGES.bunnyman,
    shortDescription: 'Botanical contrast silkscreen print from The Bunnyman Genesis collection.',
    description:
      'Contrasts vivid botanical energy against stark charcoal and gold-leaf layering around the Bunnyman motif on torn-edge archival cotton.',
    authenticityNote: 'Hand-signed by Johnny Depp; Castle Fine Art embossed provenance.',
    authorizedSeller: 'Castle Fine Art / Secondary Authenticated Gallery Desk',
    specs: [
      { label: 'Medium', value: 'Silkscreen, Gold Leaf & Silkscreen Varnish' },
      { label: 'Dimensions', value: 'Approx. 29" x 46" (Framed ~127 x 93 cm)' },
      { label: 'Edition', value: 'Limited Edition of 195, Hand-Signed' },
    ],
  },
  {
    id: 'art-bunnyman-set4',
    sku: 'ART-BMG-SET4',
    name: 'The Bunnyman Genesis — Framed Matched-Number Set of Four',
    category: 'Art Collection',
    price: 18500.0,
    currency: 'USD',
    availability: 'Secondary Gallery Inquiry',
    image: IMAGES.bunnyman,
    shortDescription: 'Complete matched-number framed portfolio: Origins, Cosmic, Flowers, and Multiverse.',
    description:
      'Museum-framed suite uniting all four works from The Bunnyman Genesis series with identical edition numbers, custom black gallery molding, and anti-reflective museum glazing.',
    authenticityNote: 'Full Castle Fine Art provenance documentation & signed certificates.',
    authorizedSeller: 'Castle Fine Art / Private Collector Desk',
    specs: [
      { label: 'Suite Contents', value: 'Origins, Cosmic, Flowers, Multiverse' },
      { label: 'Framing', value: 'Custom Black Ash Gallery Frame' },
      { label: 'Edition', value: 'Matched-Number Run of 195' },
    ],
  },

  // MOVIE & COLLECTIBLES
  {
    id: 'mov-jeanne-poster',
    sku: 'MOV-JDB-PST',
    name: 'Jeanne du Barry — Official French Theatrical One-Sheet',
    category: 'Movie & Collectibles',
    price: 45.0,
    currency: 'USD',
    availability: 'In Stock',
    image: IMAGES.hero,
    shortDescription: 'Authorized 2023 Cannes Opening Night archival theatrical cinema poster.',
    description:
      'Authentic theatrical release print from Maïwenn’s historical drama featuring Johnny Depp as King Louis XV, printed on heavy satin cinema stock.',
    authenticityNote: 'Authorized theatrical distribution print.',
    authorizedSeller: 'Studio Licensed Cinema Archive',
    specs: [
      { label: 'Film Release', value: '2023 Cannes Premiere' },
      { label: 'Dimensions', value: '27" x 40" Theatrical One-Sheet' },
    ],
  },
  {
    id: 'mov-fear-criterion',
    sku: 'MOV-FLL-CRT',
    name: 'Fear and Loathing in Las Vegas — Criterion 4K Collector Edition',
    category: 'Movie & Collectibles',
    price: 49.95,
    currency: 'USD',
    availability: 'In Stock',
    image: IMAGES.hero,
    shortDescription: 'Official Criterion Collection 4K UHD + Blu-ray edition with Ralph Steadman artwork.',
    description:
      'Restored 4K digital master approved by Terry Gilliam, housed in archival digipack packaging with essays, deleted scenes, and Hunter S. Thompson correspondence.',
    authenticityNote: 'Official Criterion Collection licensed release.',
    authorizedSeller: 'Criterion Collection Authorized Retail',
    specs: [
      { label: 'Format', value: '4K UHD + Blu-ray Special Edition' },
      { label: 'Spine', value: 'Criterion #215' },
    ],
  },
];

export const FILM_PROJECTS: FilmProject[] = [
  {
    id: 'day-drinker',
    year: '2026',
    title: 'Day Drinker',
    role: 'Lead Actor (Kelly)',
    director: 'Marc Webb',
    status: 'Post-Production / Upcoming',
    synopsis:
      'A high-stakes thriller set aboard a private luxury yacht where a bartender and a mysterious guest become entangled in an international criminal web.',
    distributor: 'Lionsgate',
  },
  {
    id: 'modi',
    year: '2024–2025',
    title: 'Modi — Three Days on the Wing of Madness',
    role: 'Director & Producer',
    director: 'Johnny Depp',
    status: 'International Festival & Theatrical Release',
    synopsis:
      'A kinetic, darkly comic seventy-two hours in war-torn 1916 Paris following Italian bohemian artist Amedeo Modigliani as he navigates chaos, critics, and love.',
    distributor: 'IN.2 Film / International Theatrical Partners',
  },
  {
    id: 'jeanne-du-barry',
    year: '2023',
    title: 'Jeanne du Barry',
    role: 'King Louis XV',
    director: 'Maïwenn',
    status: 'Available Worldwide',
    synopsis:
      'Selected as the Opening Night film of the Cannes Film Festival, chronicling the rise of Jeanne Vaubernier in the court of Versailles.',
    distributor: 'Why Not Productions / Vertical',
  },
  {
    id: 'puffins-impossible',
    year: '2022–2024',
    title: 'Puffins Impossible (Johnny Puff)',
    role: 'Voice Lead & Executive Collaborator',
    director: 'Néstor F. Dennis',
    status: 'Streaming Globally',
    synopsis:
      'Animated adventure series centered on Johnny Puff and his quirky Arctic team defending the tundra with humor and ingenuity.',
    distributor: 'Iervolino & Lady Bacardi Entertainment',
  },
];

export const NEWS_UPDATES: NewsArticle[] = [
  {
    id: 'christmas-campaign-2026',
    date: 'December 2026',
    category: 'Seasonal Experience',
    title: 'Christmas Meet & Greet Experience 2026 Opens Request Windows',
    readTime: '3 min read',
    summary:
      'Depp Society activates the winter holiday booking calendar at the standard $346/hour rate, with transparent travel and accommodation review guidelines.',
    body:
      'Prospective hosts and society supporters may now submit preferred December dates for standard hourly Meet & Greet consideration or bespoke winter reception proposals. Every request undergoes management availability verification and written itinerary review prior to confirmation.',
  },
  {
    id: 'bunnyman-catalogue',
    date: 'November 2026',
    category: 'Fine Art Archive',
    title: 'The Bunnyman Genesis Collection: Provenance & Gold-Leaf Craftsmanship',
    readTime: '4 min read',
    summary:
      'Inside the 640gsm deckled-edge silkscreen process, hand-applied gold leaf detailing, and matched-number collector sets.',
    body:
      'Across Origins, Cosmic, Flowers, and Multiverse, each edition of 195 prints unites silkscreen varnish and archival pigments with hand-embossed authentication marks. Collectors can inspect full dimensions and provenance notes inside our Art Collection gallery.',
  },
  {
    id: 'three-hearts-dispatch',
    date: 'October 2026',
    category: 'Spirits & Craft',
    title: 'Three Hearts Rum First Edition: Cognac-Finished Caribbean Blend',
    readTime: '3 min read',
    summary:
      'A closer look at the 7-year maturation profile and bespoke sculptural 700ml bottle designed with personal tattoo motifs.',
    body:
      'Matured five years in ex-bourbon casks with an Oloroso sherry whisper and finished two years in ex-Cognac barrels, Three Hearts Rum pairs craftsmanship with strict 21+ licensed retail fulfillment.',
  },
];

export const UPCOMING_EVENTS: UpcomingEventItem[] = [
  {
    id: 'ev-winter-salon',
    date: 'December 18–29, 2026',
    city: 'London & Los Angeles',
    venue: 'Private Salon Venues (By Confirmation Only)',
    title: 'Christmas Meet & Greet Request Window 2026',
    category: 'Seasonal Meet & Greet',
    availability: 'Open for Management Review',
    notes: 'Requests calculated at $346/hr; travel and approved accommodation arranged per written management guidelines.',
  },
  {
    id: 'ev-fine-art-viewing',
    date: 'January 14, 2027',
    city: 'London',
    venue: 'Curated Gallery Viewing Room',
    title: 'The Bunnyman Genesis & Archival Prints Private Viewing',
    category: 'Art Exhibition',
    availability: 'Society Member Priority Request',
    notes: 'Free entry subject to verified member status and authorized guest-list confirmation.',
  },
  {
    id: 'ev-vampires-retrospective',
    date: 'Spring 2027',
    city: 'Selected European & US Cities',
    venue: 'TBA — Pending Official Routing',
    title: 'Hollywood Vampires Live Showcase Dates',
    category: 'Music & Live Appearance',
    availability: 'Routing Pending Official Announcement',
    notes: 'Eligible society members receive priority notification once dates are formally authorized.',
  },
];
