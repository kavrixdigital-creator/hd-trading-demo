import {ArrowRight} from 'lucide-react';
import {motion} from 'motion/react';
import {useState} from 'react';
import {STUDIO_IMAGES} from '../data/assets';
import {COLLECTION_HIGHLIGHTS} from '../data/catalogueData';
import {ProductCategory} from '../types/catalogue';

interface HeroSectionProps {
  onRequestQuoteClick: () => void;
  onExploreCatalogueClick: () => void;
  onSelectCollectionCategory: (category: ProductCategory) => void;
}

export function HeroSection({
  onRequestQuoteClick,
  onExploreCatalogueClick,
  onSelectCollectionCategory,
}: HeroSectionProps) {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <section className="bg-[#092D26] text-[#F7F4ED]">
      {/* Two-Column Luxury Editorial Split */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 pt-10 pb-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Typography Column */}
          <motion.div
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6 flex flex-col justify-between py-2 lg:py-4"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#C9A96E] mb-4">
                HD Trading · Wholesale Fragrance &amp; Packaging Concept
              </p>
              <h1
                className="font-serif font-medium tracking-tight text-[#F7F4ED] leading-[1.06] mb-6"
                style={{
                  fontSize: 'clamp(2.35rem, 4.1vw, 3.85rem)',
                  textWrap: 'balance',
                }}
              >
                Architectural Flacons, Fine Oils &amp; Bespoke Coffrets for Trade Buyers
              </h1>
              <p className="text-base sm:text-[17px] leading-relaxed text-[#F7F4ED]/80 max-w-xl mb-8">
                An editorial B2B demonstration catalogue built for perfume retailers,
                resellers, and private-label founders to specify components, prepare
                structured quotation briefs, and review sample enquiries.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onRequestQuoteClick}
                  className="inline-flex items-center gap-2.5 bg-[#C9A96E] text-[#111312] hover:bg-[#D5B983] px-6 py-3.5 text-sm font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Request Wholesale Quote</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onExploreCatalogueClick}
                  className="inline-flex items-center gap-2 border border-[#F7F4ED]/30 text-[#F7F4ED] hover:border-[#C9A96E] hover:text-[#C9A96E] px-6 py-3.5 text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore Catalogue</span>
                </button>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#C9A96E]/25 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#F7F4ED]/70">
              <span>Concentrated Oils</span>
              <span aria-hidden="true" className="text-[#C9A96E]">
                ·
              </span>
              <span>Heavy-Base Glassware</span>
              <span aria-hidden="true" className="text-[#C9A96E]">
                ·
              </span>
              <span>FEA 15 Closures &amp; Pumps</span>
              <span aria-hidden="true" className="text-[#C9A96E]">
                ·
              </span>
              <span>Rigid Coffrets</span>
            </div>
          </motion.div>

          {/* Right Hero Photography */}
          <motion.div
            initial={{opacity: 0, scale: 0.985}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6 relative border border-[#C9A96E]/30 bg-[#061E19] overflow-hidden min-h-[280px] sm:min-h-[360px] lg:min-h-[440px]"
          >
            {!heroImgError ? (
              <img
                src={STUDIO_IMAGES.hero.src}
                alt={STUDIO_IMAGES.hero.alt}
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="w-full h-full object-cover lg:absolute lg:inset-0"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center p-8 text-center">
                <p className="font-serif text-2xl text-[#C9A96E]">
                  HD Trading — Illustrative Atelier Composition
                </p>
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-5 flex items-end justify-between gap-4">
              <p className="text-xs text-[#F7F4ED]/90 tracking-wide">
                Illustrative Atelier Showcase · Demonstration Photography
              </p>
              <span className="text-[11px] font-mono text-[#C9A96E] shrink-0">
                Concept 2026
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 4-Column Collection Highlights Strip below the Hero Split */}
      <div
        id="collections"
        className="border-t border-[#C9A96E]/20 bg-[#061E19]"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COLLECTION_HIGHLIGHTS.map((col, idx) => (
              <button
                key={col.id}
                type="button"
                onClick={() => {
                  if (col.categoryLink !== 'All') {
                    onSelectCollectionCategory(col.categoryLink);
                  }
                }}
                className="group text-left border border-[#C9A96E]/20 hover:border-[#C9A96E]/65 bg-[#092D26]/65 p-5 transition-colors flex flex-col justify-between gap-4 cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-[#C9A96E] mb-2">
                    <span>0{idx + 1}</span>
                    <span>{col.categoryLink}</span>
                  </div>
                  <h2 className="font-serif text-xl font-medium text-[#F7F4ED] group-hover:text-[#C9A96E] transition-colors mb-1.5">
                    {col.name}
                  </h2>
                  <p className="text-xs leading-relaxed text-[#F7F4ED]/70">
                    {col.description}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#C9A96E]/15 flex items-center justify-between text-xs text-[#C9A96E]">
                  <span>{col.specHighlight}</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
