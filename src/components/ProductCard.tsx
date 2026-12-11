import { useState } from 'react';
import { ExternalLink, Minus, Plus, ShieldCheck, ShoppingBag, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Product } from '../types/domain';
import { MediaFrame } from './MediaFrame';

export function ProductCard({
  product,
  age21Confirmed = false,
  onRequireAgeConfirm,
}: {
  product: Product;
  age21Confirmed?: boolean;
  onRequireAgeConfirm?: () => void;
}) {
  const { addToCart } = useApp();
  const [qty, setQty] = useState(1);
  const [variant, setVariant] = useState(product.variants?.[0] ?? undefined);
  const [detailOpen, setDetailOpen] = useState(false);

  const handleAdd = () => {
    if (product.requiresAge21 && !age21Confirmed) {
      onRequireAgeConfirm?.();
      return;
    }
    addToCart(product, qty, variant);
  };

  return (
    <>
      <article className="group flex flex-col border border-white/10 bg-[#121216] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#C6A45C]/40">
        <button
          type="button"
          onClick={() => setDetailOpen(true)}
          className="text-left focus-visible:outline-2 focus-visible:outline-[#C6A45C]"
        >
          <MediaFrame src={product.image} alt={product.name} aspectClass="aspect-[4/3]" />
        </button>

        <div className="flex flex-1 flex-col p-5 space-y-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs text-[#A8A095]">
              <span className="uppercase tracking-[0.14em] text-[#C6A45C]">{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.availability}</span>
            </div>
            <h3 className="font-serif text-xl font-semibold text-[#F5EFE6] leading-snug">
              <button
                type="button"
                onClick={() => setDetailOpen(true)}
                className="text-left hover:text-[#C6A45C] transition-colors"
              >
                {product.name}
              </button>
            </h3>
            <p className="text-sm text-[#BFB7AA] line-clamp-2">{product.shortDescription}</p>
          </div>

          <div className="mt-auto pt-3 border-t border-white/10 space-y-3">
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-mono text-lg font-medium text-[#F5EFE6] tabular-nums">
                ${product.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <span className="font-mono text-xs text-[#8D857A]">{product.sku}</span>
            </div>

            {product.variants && product.variants.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {product.variants.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setVariant(v)}
                    className={`px-2.5 py-1 text-xs border transition-colors ${
                      variant === v
                        ? 'border-[#C6A45C] bg-[#C6A45C]/15 text-[#C6A45C]'
                        : 'border-white/15 text-[#BFB7AA] hover:border-white/35'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            )}

            <div className="flex items-center gap-2">
              <div className="inline-flex items-center border border-white/15 bg-[#0B0B0D]">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-2.5 py-2 text-[#BFB7AA] hover:text-[#F5EFE6]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-8 text-center font-mono text-xs tabular-nums">{qty}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQty((q) => Math.min(25, q + 1))}
                  className="px-2.5 py-2 text-[#BFB7AA] hover:text-[#F5EFE6]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#C6A45C] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#0B0B0D] whitespace-nowrap transition-colors hover:bg-[#D5B777]"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>{product.requiresAge21 ? 'Add Request' : 'Add to Cart'}</span>
              </button>
            </div>

            {product.externalPurchaseUrl && (
              <a
                href={product.externalPurchaseUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[#C6A45C] hover:underline"
              >
                <span>Authorized Seller: {product.authorizedSeller}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        </div>
      </article>

      {detailOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[#C6A45C]/30 bg-[#121216] p-6 sm:p-8">
            <button
              type="button"
              aria-label="Close details"
              onClick={() => setDetailOpen(false)}
              className="absolute right-4 top-4 p-2 text-[#BFB7AA] hover:text-[#F5EFE6]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <MediaFrame src={product.image} alt={product.name} aspectClass="aspect-[4/3]" />
              <div className="space-y-4">
                <div className="text-xs text-[#A8A095] flex items-center gap-2">
                  <span className="uppercase tracking-widest text-[#C6A45C]">{product.category}</span>
                  <span>·</span>
                  <span>{product.availability}</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F5EFE6]">
                  {product.name}
                </h2>
                <p className="font-mono text-xl text-[#C6A45C] tabular-nums">
                  ${product.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD
                </p>
                <p className="text-sm leading-relaxed text-[#D6CEC2]">{product.description}</p>

                <dl className="border-t border-white/10 pt-3 space-y-2 text-xs">
                  {product.specs.map((spec) => (
                    <div key={spec.label} className="flex justify-between gap-4 border-b border-white/5 pb-1.5">
                      <dt className="text-[#8D857A] uppercase tracking-wider">{spec.label}</dt>
                      <dd className="text-[#F5EFE6] text-right">{spec.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="border border-[#C6A45C]/25 bg-[#0B0B0D] p-3 text-xs text-[#BFB7AA] flex items-start gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-[#C6A45C] shrink-0 mt-0.5" />
                  <span>{product.authenticityNote}</span>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      handleAdd();
                      setDetailOpen(false);
                    }}
                    className="inline-flex items-center gap-2 bg-[#C6A45C] px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#0B0B0D] hover:bg-[#D5B777]"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>Add to Shopping Bag</span>
                  </button>
                  {product.externalPurchaseUrl && (
                    <a
                      href={product.externalPurchaseUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 border border-white/20 px-4 py-2.5 text-xs uppercase tracking-wider text-[#F5EFE6] hover:border-[#C6A45C]"
                    >
                      <span>Visit Authorized Seller</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
