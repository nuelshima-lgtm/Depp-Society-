import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import {
  FILM_PROJECTS,
  IMAGES,
  NEWS_UPDATES,
  PRODUCTS,
  UPCOMING_EVENTS,
} from '../data/catalog';
import { useApp } from '../context/AppContext';
import { MediaFrame } from '../components/MediaFrame';
import { ProductCard } from '../components/ProductCard';

const CAROUSEL_SLIDES = [
  {
    id: 'salon',
    image: IMAGES.hero,
    kicker: 'The Depp Society Salon',
    title: 'Cinema, Art & Timeless Collector Culture',
    description:
      'A curated community uniting supporters, limited fine-art archives, official band editions, and authorized Meet & Greet booking requests.',
    to: '/about',
    cta: 'Explore Depp Society',
  },
  {
    id: 'christmas-2026',
    image: IMAGES.christmas,
    kicker: 'Seasonal Spotlight · 2026',
    title: 'Christmas Meet & Greet Experience 2026',
    description:
      'Make this Christmas an experience to remember. Explore booking durations from 1 to 24 hours at $346/hr and submit your preferred date for management review.',
    to: '/campaigns',
    cta: 'View Christmas Campaign',
  },
  {
    id: 'bunnyman',
    image: IMAGES.bunnyman,
    kicker: 'Castle Fine Art Archive',
    title: 'The Bunnyman Genesis — Gold Leaf & Silkscreen',
    description:
      'Hand-signed limited editions of 195 on 640gsm deckled-edge paper with personal embossed provenance.',
    to: '/art-collection',
    cta: 'Discover Artwork',
  },
  {
    id: 'three-hearts',
    image: IMAGES.rum,
    kicker: 'Artisanal Caribbean Spirits',
    title: 'Three Hearts Rum — First Edition 700ml',
    description:
      'Seven-year Caribbean rum finished in ex-Cognac casks with a sculptural embossed vessel. 21+ compliance & authorized retailers.',
    to: '/three-hearts-rum',
    cta: 'Explore Three Hearts Rum',
  },
  {
    id: 'vampires',
    image: IMAGES.vampires,
    kicker: 'Live Rock & Touring Merch',
    title: 'Hollywood Vampires — Official Apparel & Vinyl',
    description:
      'Licensed tour shirts, heavyweight fleece hoodies, gatefold 180g vinyl pressings, and archival stage lithographs.',
    to: '/hollywood-vampires',
    cta: 'Shop Band Collection',
  },
];

export function HomePage() {
  const { activeCampaign, siteConfig } = useApp();
  const [slideIdx, setSlideIdx] = useState(0);

  const featuredProducts = [
    PRODUCTS.find((p) => p.id === 'thr-single-700')!,
    PRODUCTS.find((p) => p.id === 'hv-bat-tee')!,
    PRODUCTS.find((p) => p.id === 'art-bunnyman-origins')!,
  ];

  const currentSlide = CAROUSEL_SLIDES[slideIdx];

  return (
    <div>
      {/* 1. Cinematic Hero */}
      <section className="relative min-h-[78vh] flex items-end border-b border-[#C6A45C]/20 overflow-hidden">
        <img
          src={IMAGES.hero}
          alt="DEPP SOCIETY Private Screening Lounge"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/65 to-[#0B0B0D]/25" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-3xl space-y-6">
            <p className="text-xs uppercase tracking-[0.28em] text-[#C6A45C]">
              THE ART • THE LEGACY • THE EXPERIENCE
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#F5EFE6] leading-[1.08]">
              DEPP SOCIETY
            </h1>
            <p className="text-base sm:text-lg text-[#DFD7CA] max-w-2xl leading-relaxed">
              Welcome to a curated destination for genuine supporters, fine art collectors, music enthusiasts, and bespoke event inquiries — built on verified provenance, transparent terms, and elevated hospitality.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/fan-registration"
                className="inline-flex items-center gap-2 bg-[#C6A45C] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0B0D] whitespace-nowrap transition-colors hover:bg-[#D5B777]"
              >
                <span>Join Fan Club</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/store"
                className="inline-flex items-center gap-2 border border-[#F5EFE6]/30 bg-[#0B0B0D]/70 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5EFE6] whitespace-nowrap transition-colors hover:border-[#C6A45C] hover:text-[#C6A45C]"
              >
                <span>Explore Merchandise</span>
              </Link>
              <Link
                to="/meet-and-greet"
                className="inline-flex items-center gap-2 border border-[#F5EFE6]/30 bg-[#0B0B0D]/70 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5EFE6] whitespace-nowrap transition-colors hover:border-[#C6A45C] hover:text-[#C6A45C]"
              >
                <span>Meet &amp; Greet Booking</span>
              </Link>
              <Link
                to="/art-collection"
                className="inline-flex items-center gap-2 border border-[#F5EFE6]/30 bg-[#0B0B0D]/70 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5EFE6] whitespace-nowrap transition-colors hover:border-[#C6A45C] hover:text-[#C6A45C]"
              >
                <span>Discover Artwork</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Seasonal Spotlight Banner (Christmas Meet & Greet Experience 2026) */}
      <section className="border-b border-[#C6A45C]/20 bg-[#130D10]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6">
              <MediaFrame
                src={activeCampaign.image}
                alt={activeCampaign.title}
                aspectClass="aspect-[16/9] lg:h-full"
              />
            </div>
            <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C6A45C]">
                <span>Seasonal Campaign</span>
                <span aria-hidden="true">·</span>
                <span>{activeCampaign.season}</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F5EFE6]">
                {activeCampaign.title}
              </h2>
              <p className="font-serif italic text-xl text-[#DFD7CA]">{activeCampaign.headline}</p>
              <p className="text-sm text-[#C8C0B4] leading-relaxed">{activeCampaign.message}</p>
              <div className="flex flex-wrap items-center gap-6 pt-2 text-sm border-t border-white/10">
                <div>
                  <span className="block text-xs uppercase tracking-wider text-[#9C9488]">
                    Standard Hourly Rate
                  </span>
                  <span className="font-mono text-lg text-[#C6A45C] tabular-nums">
                    ${siteConfig.meetAndGreetHourlyRate} / hour
                  </span>
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider text-[#9C9488]">
                    Campaign Window
                  </span>
                  <span className="font-mono text-sm text-[#F5EFE6] tabular-nums">
                    {activeCampaign.startDate} to {activeCampaign.endDate}
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/campaigns"
                  className="inline-flex items-center gap-2 bg-[#6E1E2B] border border-[#C6A45C]/40 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5EFE6] hover:bg-[#822534]"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Explore Seasonal Experience</span>
                </Link>
                <Link
                  to="/meet-and-greet"
                  className="inline-flex items-center gap-2 border border-[#C6A45C]/40 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#C6A45C] hover:bg-[#C6A45C]/10"
                >
                  <span>Calculate &amp; Request Booking</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Photographic Carousel */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 border-b border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C6A45C]">Curated Showcase</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F5EFE6] mt-1">
              Authorized Worlds of Depp Society
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() =>
                setSlideIdx((i) => (i - 1 + CAROUSEL_SLIDES.length) % CAROUSEL_SLIDES.length)
              }
              className="h-10 w-10 inline-flex items-center justify-center border border-white/20 text-[#F5EFE6] hover:border-[#C6A45C] hover:text-[#C6A45C]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="font-mono text-xs text-[#9C9488] px-2 tabular-nums">
              0{slideIdx + 1} / 0{CAROUSEL_SLIDES.length}
            </span>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => setSlideIdx((i) => (i + 1) % CAROUSEL_SLIDES.length)}
              className="h-10 w-10 inline-flex items-center justify-center border border-white/20 text-[#F5EFE6] hover:border-[#C6A45C] hover:text-[#C6A45C]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 border border-white/10 bg-[#121216] items-stretch">
          <div className="lg:col-span-7">
            <MediaFrame
              src={currentSlide.image}
              alt={currentSlide.title}
              aspectClass="aspect-[16/9] lg:h-full"
            />
          </div>
          <div className="lg:col-span-5 p-8 lg:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.2em] text-[#C6A45C]">
                {currentSlide.kicker}
              </p>
              <h3 className="font-serif text-3xl font-semibold text-[#F5EFE6]">
                {currentSlide.title}
              </h3>
              <p className="text-sm text-[#C8C0B4] leading-relaxed">{currentSlide.description}</p>
            </div>
            <div className="space-y-4">
              <Link
                to={currentSlide.to}
                className="inline-flex items-center gap-2 bg-[#C6A45C] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0B0D] hover:bg-[#D5B777]"
              >
                <span>{currentSlide.cta}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <div className="flex items-center gap-2 pt-2">
                {CAROUSEL_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Select slide ${s.title}`}
                    onClick={() => setSlideIdx(idx)}
                    className={`h-1.5 transition-all ${
                      idx === slideIdx ? 'w-8 bg-[#C6A45C]' : 'w-3 bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Storefront Collections */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 border-b border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C6A45C]">Verified Merchandise</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F5EFE6] mt-1">
              Featured Rum, Band Editions &amp; Fine Art
            </h2>
          </div>
          <div className="flex flex-wrap gap-4 text-xs uppercase tracking-wider">
            <Link to="/three-hearts-rum" className="text-[#C6A45C] hover:underline">Three Hearts Rum</Link>
            <Link to="/hollywood-vampires" className="text-[#C6A45C] hover:underline">Hollywood Vampires</Link>
            <Link to="/jewellery" className="text-[#C6A45C] hover:underline">Jewellery</Link>
            <Link to="/art-collection" className="text-[#C6A45C] hover:underline">Art Collection</Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. Fan Club Membership + Jewellery Highlight */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 border-b border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <div className="border border-[#C6A45C]/30 bg-[#121216] p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.2em] text-[#C6A45C]">
                Community &amp; Patronage
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#F5EFE6]">
                Fan Club Membership
              </h2>
              <p className="text-sm text-[#C8C0B4] leading-relaxed">
                A dedicated community for genuine supporters featuring an official membership card where authorized, branded T-shirt, event recognition, and structured monthly charity pledges.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-white/10">
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#9C9488] block">
                    Application Fee
                  </span>
                  <span className="font-mono text-xl text-[#C6A45C] tabular-nums">
                    ${siteConfig.membershipFee.toLocaleString('en-US')}
                  </span>
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#9C9488] block">
                    Renewal Terms
                  </span>
                  <span className="text-sm text-[#F5EFE6]">Monthly · Transparent Disclosure</span>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/fan-registration"
                className="inline-flex items-center gap-2 bg-[#C6A45C] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0B0D] hover:bg-[#D5B777]"
              >
                <span>Open Application Form</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/membership"
                className="inline-flex items-center gap-2 border border-white/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5EFE6] hover:border-[#C6A45C]"
              >
                <span>Membership Terms &amp; Renewal</span>
              </Link>
            </div>
          </div>

          <div className="border border-white/10 bg-[#121216] grid grid-cols-1 sm:grid-cols-2 items-stretch">
            <MediaFrame
              src={IMAGES.jewellery}
              alt="925 Sterling Silver Jewellery Showcase"
              aspectClass="aspect-[4/3] sm:h-full"
            />
            <div className="p-7 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-[0.2em] text-[#C6A45C]">
                  Silversmith &amp; Exhibition Pieces
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#F5EFE6]">
                  Featured Jewellery
                </h3>
                <p className="text-sm text-[#C8C0B4]">
                  Discover official exhibition accessories alongside honestly labeled 925 sterling silver tribute rings, layered coin chains, and bridle leather cuffs.
                </p>
              </div>
              <Link
                to="/jewellery"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#C6A45C] hover:underline"
              >
                <span>Browse Jewellery Collection</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Latest Projects, Upcoming Events & Latest News */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Latest Projects */}
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h2 className="font-serif text-2xl font-semibold text-[#F5EFE6]">Latest Projects</h2>
              <Link to="/projects" className="text-xs uppercase tracking-wider text-[#C6A45C] hover:underline">
                All Projects
              </Link>
            </div>
            <div className="space-y-5">
              {FILM_PROJECTS.slice(0, 3).map((proj) => (
                <div key={proj.id} className="border-b border-white/5 pb-4 space-y-1">
                  <div className="text-xs text-[#9C9488] flex items-center gap-2">
                    <span className="font-mono text-[#C6A45C]">{proj.year}</span>
                    <span>·</span>
                    <span>{proj.role}</span>
                  </div>
                  <h3 className="font-serif text-lg text-[#F5EFE6]">{proj.title}</h3>
                  <p className="text-xs text-[#BFB7AA]">{proj.synopsis}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h2 className="font-serif text-2xl font-semibold text-[#F5EFE6]">Upcoming Events</h2>
              <Link to="/upcoming-events" className="text-xs uppercase tracking-wider text-[#C6A45C] hover:underline">
                Full Calendar
              </Link>
            </div>
            <div className="space-y-5">
              {UPCOMING_EVENTS.map((ev) => (
                <div key={ev.id} className="border-b border-white/5 pb-4 space-y-1">
                  <div className="text-xs text-[#9C9488] flex items-center gap-2">
                    <span className="text-[#C6A45C]">{ev.date}</span>
                    <span>·</span>
                    <span>{ev.city}</span>
                  </div>
                  <h3 className="font-serif text-lg text-[#F5EFE6]">{ev.title}</h3>
                  <p className="text-xs text-[#BFB7AA]">{ev.notes}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Latest News */}
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h2 className="font-serif text-2xl font-semibold text-[#F5EFE6]">Latest News</h2>
              <Link to="/news" className="text-xs uppercase tracking-wider text-[#C6A45C] hover:underline">
                All Dispatches
              </Link>
            </div>
            <div className="space-y-5">
              {NEWS_UPDATES.map((item) => (
                <div key={item.id} className="border-b border-white/5 pb-4 space-y-1">
                  <div className="text-xs text-[#9C9488] flex items-center gap-2">
                    <span className="text-[#C6A45C]">{item.date}</span>
                    <span>·</span>
                    <span>{item.category}</span>
                    <span>·</span>
                    <span>{item.readTime}</span>
                  </div>
                  <h3 className="font-serif text-lg text-[#F5EFE6]">{item.title}</h3>
                  <p className="text-xs text-[#BFB7AA]">{item.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
