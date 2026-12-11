import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ExternalLink, Search, ShieldCheck } from 'lucide-react';
import { IMAGES, PRODUCTS } from '../data/catalog';
import type { ProductCategory } from '../types/domain';
import { MediaFrame } from '../components/MediaFrame';
import { ProductCard } from '../components/ProductCard';

const CATEGORIES: ('All' | ProductCategory)[] = [
  'All',
  'Three Hearts Rum',
  'Hollywood Vampires',
  'Jewellery',
  'Art Collection',
  'Movie & Collectibles',
];

export function MerchandiseStorePage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 space-y-10">
      <header className="border-b border-white/10 pb-8 space-y-4">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C6A45C]">Curated Storefront</p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#F5EFE6]">
          Merchandise Store
        </h1>
        <p className="max-w-2xl text-sm text-[#C8C0B4]">
          Legitimate, provenance-documented merchandise across Three Hearts Rum, Hollywood Vampires band editions, Castle Fine Art collections, official exhibition jewellery, artisan sterling tributes, and studio-licensed collectibles.
        </p>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-3">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap border transition-colors ${
                  selectedCategory === cat
                    ? 'border-[#C6A45C] bg-[#C6A45C] text-[#0B0B0D]'
                    : 'border-white/15 bg-[#121216] text-[#D6CEC2] hover:border-[#C6A45C]/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="h-4 w-4 text-[#8D857A] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products or SKU..."
              className="w-full border border-white/15 bg-[#121216] pl-9 pr-4 py-2 text-sm text-[#F5EFE6] placeholder:text-[#8D857A] focus:border-[#C6A45C] focus:outline-none"
            />
          </div>
        </div>
      </header>

      {filtered.length === 0 ? (
        <div className="border border-white/10 bg-[#121216] p-12 text-center space-y-3">
          <p className="font-serif text-2xl text-[#F5EFE6]">No matching items found</p>
          <p className="text-sm text-[#A8A095]">Try clearing your search filter or selecting another collection.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="border border-[#C6A45C]/50 px-4 py-2 text-xs uppercase tracking-wider text-[#C6A45C]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export function ThreeHeartsRumPage() {
  const [ageVerified, setAgeVerified] = useState(false);
  const [ageWarning, setAgeWarning] = useState(false);
  const rumProducts = PRODUCTS.filter((p) => p.category === 'Three Hearts Rum');

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border-b border-white/10 pb-12">
        <div className="lg:col-span-6">
          <MediaFrame
            src={IMAGES.rum}
            alt="Three Hearts Rum First Edition 700ml"
            aspectClass="aspect-[4/3] lg:h-full"
          />
        </div>
        <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C6A45C]">
            Artisanal Caribbean Spirits · First Edition
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#F5EFE6]">
            Three Hearts Rum
          </h1>
          <p className="text-sm text-[#D6CEC2] leading-relaxed">
            Co-founded by Johnny Depp and Bobby DeLeon, Three Hearts Rum First Edition is a 7-year-old Caribbean rum matured five years in ex-bourbon casks with a hint of Oloroso sherry, then finished two years in ex-Cognac barrels (40% ABV, 700ml). Every sculpted vessel carries personal tattoo emblems and the base motto: <em>"No fear, no malice, no envy."</em>
          </p>

          <div className="border border-[#C6A45C]/30 bg-[#121216] p-5 space-y-3">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-[#C6A45C] shrink-0 mt-0.5" />
              <div className="space-y-1 text-xs text-[#D6CEC2]">
                <p className="font-semibold text-[#F5EFE6]">
                  Alcohol Licensing, 21+ Age Verification &amp; Shipping Compliance
                </p>
                <p>
                  Direct alcohol sales require licensed retail fulfillment and adult (21+) signature upon delivery. Listings below provide verified official retail pricing with direct referral to authorized sellers (threehearts.com) and licensed fulfillment requests where permitted by law.
                </p>
              </div>
            </div>

            <label className="flex items-center gap-3 pt-2 border-t border-white/10 cursor-pointer text-sm text-[#F5EFE6]">
              <input
                type="checkbox"
                checked={ageVerified}
                onChange={(e) => {
                  setAgeVerified(e.target.checked);
                  if (e.target.checked) setAgeWarning(false);
                }}
                className="h-4 w-4 accent-[#C6A45C]"
              />
              <span>I confirm I am of legal drinking age (21+ in the US or legal age in my jurisdiction).</span>
            </label>
            {ageWarning && (
              <p className="text-xs text-[#E57373]">
                Please confirm legal drinking age (21+) above before adding Three Hearts Rum to your order request.
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="https://threehearts.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#C6A45C] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0B0D] hover:bg-[#D5B777]"
            >
              <span>Visit Official ThreeHearts.com</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://woodencork.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-white/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5EFE6] hover:border-[#C6A45C]"
            >
              <span>Authorized Retailer: Wooden Cork</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
        {rumProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            age21Confirmed={ageVerified}
            onRequireAgeConfirm={() => setAgeWarning(true)}
          />
        ))}
      </div>
    </div>
  );
}

export function HollywoodVampiresPage() {
  const hvProducts = PRODUCTS.filter((p) => p.category === 'Hollywood Vampires');

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border-b border-white/10 pb-12">
        <div className="lg:col-span-6">
          <MediaFrame
            src={IMAGES.vampires}
            alt="Hollywood Vampires Live Stage"
            aspectClass="aspect-[4/3] lg:h-full"
          />
        </div>
        <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C6A45C]">
            Supergroup Apparel, Vinyl &amp; Memorabilia
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#F5EFE6]">
            Hollywood Vampires
          </h1>
          <p className="text-sm text-[#D6CEC2] leading-relaxed">
            Founded by Alice Cooper, Johnny Depp, and Joe Perry, Hollywood Vampires brings together classic rock tribute and original studio recordings. Browse verified band T-shirts, heavyweight tour hoodies, caps, lithograph posters, and 180g vinyl pressings sourced from official band channels and licensed distributors.
          </p>
          <a
            href="https://store.hollywoodvampires.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center gap-2 border border-[#C6A45C]/50 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#C6A45C] hover:bg-[#C6A45C]/10"
          >
            <span>Official Store Reference</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {hvProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export function JewelleryPage() {
  const jewelleryProducts = PRODUCTS.filter((p) => p.category === 'Jewellery');

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border-b border-white/10 pb-12">
        <div className="lg:col-span-6">
          <MediaFrame
            src={IMAGES.jewellery}
            alt="925 Sterling Silver Rings and Leather Cuffs"
            aspectClass="aspect-[4/3] lg:h-full"
          />
        </div>
        <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C6A45C]">
            Exhibition &amp; Artisan Silver Vault
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#F5EFE6]">
            Jewellery Collection
          </h1>
          <p className="text-sm text-[#D6CEC2] leading-relaxed">
            Featuring official exhibition accessories alongside handcrafted 925 sterling silver rings, layered coin chains, and distressed leather cuffs crafted by independent silversmiths.
          </p>
          <div className="border border-[#C6A45C]/25 bg-[#121216] p-4 flex items-start gap-3 text-xs text-[#C8C0B4]">
            <ShieldCheck className="h-4 w-4 text-[#C6A45C] shrink-0 mt-0.5" />
            <span>
              Authenticity Transparency: Depp Society clearly separates official exhibition accessories from independent artisan 925 sterling silver tribute craft. Unofficial artisan works are never falsely labeled as official celebrity-branded merchandise.
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {jewelleryProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export function ArtCollectionPage() {
  const artProducts = PRODUCTS.filter((p) => p.category === 'Art Collection');

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border-b border-white/10 pb-12">
        <div className="lg:col-span-7">
          <MediaFrame
            src={IMAGES.bunnyman}
            alt="The Bunnyman Genesis Exhibition Gallery"
            aspectClass="aspect-[4/3] lg:h-full"
          />
        </div>
        <div className="lg:col-span-5 flex flex-col justify-center space-y-5">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C6A45C]">
            Fine Art Gallery · Castle Fine Art Provenance
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#F5EFE6]">
            Art Collection
          </h1>
          <p className="text-sm text-[#D6CEC2] leading-relaxed">
            Explore verified limited-edition releases led by <em>The Bunnyman Genesis</em> series — silkscreen and archival pigment prints enriched with hand-applied gold leaf, silkscreen varnish, and torn-edge 640gsm rag paper. Each work is hand-signed and emboss-stamped.
          </p>
          <dl className="border-t border-white/10 pt-4 space-y-2 text-xs">
            <div className="flex justify-between">
              <dt className="text-[#8D857A] uppercase">Edition Run</dt>
              <dd className="text-[#F5EFE6]">Limited to 195 Hand-Signed Prints</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#8D857A] uppercase">Dimensions</dt>
              <dd className="text-[#F5EFE6]">Approx. 29&quot; × 46&quot; (Framed ~127 × 93 cm)</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#8D857A] uppercase">Authentication</dt>
              <dd className="text-[#F5EFE6]">Hand Signature &amp; Bunnyman Emboss Stamp</dd>
            </div>
          </dl>
          <Link
            to="/contact"
            className="inline-flex w-fit items-center gap-2 border border-[#C6A45C]/50 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#C6A45C] hover:bg-[#C6A45C]/10"
          >
            <span>Request Private Collector Provenance</span>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {artProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
