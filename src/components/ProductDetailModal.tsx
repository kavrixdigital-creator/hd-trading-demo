import {Check, Plus, X, ZoomIn} from 'lucide-react';
import {useEffect, useState} from 'react';
import {MeasurementUnit, Product} from '../types/catalogue';
import {ProductVisual} from './ProductVisual';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBasket: (
    product: Product,
    quantity: number,
    unit: MeasurementUnit,
    note: string
  ) => void;
  onGoToPrivateLabel: (product: Product) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToBasket,
  onGoToPrivateLabel,
}: ProductDetailModalProps) {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [quantity, setQuantity] = useState<number>(1);
  const [unit, setUnit] = useState<MeasurementUnit>('Pieces');
  const [note, setNote] = useState('');
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setActiveSlideIndex(0);
      setQuantity(product.defaultQty);
      setUnit(product.defaultUnit);
      setNote('');
      setJustAdded(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeSlide =
    product.gallerySlides[activeSlideIndex] || product.gallerySlides[0];

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const safeQty = Number.isFinite(quantity) && quantity > 0 ? quantity : 1;
    onAddToBasket(product, safeQty, unit, note);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-[2px] p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-[#F7F4ED] text-[#111312] w-full max-w-5xl border border-[#C9A96E]/40 shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="bg-[#092D26] text-[#F7F4ED] px-6 py-4 flex items-center justify-between gap-4 border-b border-[#C9A96E]/25 shrink-0">
          <div className="flex items-center gap-3 text-xs min-w-0">
            <span className="font-mono text-[#C9A96E] shrink-0">
              {product.sampleCode}
            </span>
            <span aria-hidden="true" className="text-[#F7F4ED]/40">
              /
            </span>
            <span className="truncate text-[#F7F4ED]/85">
              {product.collection}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product detail view"
            className="p-1.5 text-[#F7F4ED]/75 hover:text-[#C9A96E] transition-colors rounded-sm cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto flex-1 grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: Interactive Gallery & Zoom */}
          <div className="lg:col-span-6 bg-[#EFE9DC] p-5 sm:p-7 flex flex-col gap-4 border-b lg:border-b-0 lg:border-r border-[#092D26]/12">
            <div className="relative aspect-[4/3] w-full border border-[#092D26]/15 bg-white overflow-hidden">
              <ProductVisual
                imageKey={product.imageKey}
                blueprintKind={product.blueprintKind}
                sampleCode={product.sampleCode}
                productName={product.name}
                mode={activeSlide.mode}
                finishSwatches={product.finishSwatches}
                enableZoom={activeSlide.mode === 'photo'}
                className="w-full h-full"
              />
              {activeSlide.mode === 'photo' && (
                <div className="pointer-events-none absolute bottom-3 right-3 bg-[#111312]/80 text-[#F7F4ED] px-2.5 py-1 text-[11px] flex items-center gap-1.5 rounded-sm">
                  <ZoomIn className="w-3.5 h-3.5 text-[#C9A96E]" aria-hidden="true" />
                  <span>Hover or click to zoom</span>
                </div>
              )}
            </div>

            <p className="text-xs text-[#111312]/70 leading-relaxed">
              {activeSlide.caption}
            </p>

            {/* Gallery Thumbnails */}
            <div
              role="tablist"
              aria-label="Product visual gallery slides"
              className="grid grid-cols-3 gap-3"
            >
              {product.gallerySlides.map((slide, index) => {
                const active = index === activeSlideIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveSlideIndex(index)}
                    className={`text-left border transition-colors cursor-pointer bg-white overflow-hidden ${
                      active
                        ? 'border-[#092D26] ring-1 ring-[#092D26]'
                        : 'border-[#092D26]/15 hover:border-[#092D26]/50'
                    }`}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <ProductVisual
                        imageKey={product.imageKey}
                        blueprintKind={product.blueprintKind}
                        sampleCode={product.sampleCode}
                        productName={product.name}
                        mode={slide.mode}
                        finishSwatches={product.finishSwatches}
                        className="w-full h-full"
                      />
                    </div>
                    <div className="px-2.5 py-1.5 text-[11px] font-medium text-[#092D26] truncate border-t border-[#092D26]/10">
                      {slide.title}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Specifications & Quote Configuration */}
          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#092D26]/75 mb-2">
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span>Concept Demonstration Item</span>
              </div>

              <h2
                id="pdp-title"
                className="font-serif text-3xl font-medium text-[#092D26] leading-tight mb-2"
              >
                {product.name}
              </h2>
              <p className="text-sm font-medium text-[#111312]/75 mb-4">
                {product.subtitle}
              </p>
              <p className="text-sm leading-relaxed text-[#111312]/80 mb-6">
                {product.description}
              </p>

              {/* Technical Specifications Table */}
              <div className="border-t border-[#092D26]/15 mb-6">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#092D26]/70 py-3">
                  Illustrative Specifications
                </h3>
                <dl className="divide-y divide-[#092D26]/10 border-y border-[#092D26]/10 text-xs">
                  {product.specifications.map((spec) => (
                    <div
                      key={spec.label}
                      className="py-2.5 flex items-baseline justify-between gap-4"
                    >
                      <dt className="text-[#111312]/65 shrink-0">{spec.label}</dt>
                      <dd className="font-medium text-[#111312] text-right tabular-nums">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Quote Configuration Form */}
            <form
              onSubmit={handleAdd}
              className="bg-white border border-[#092D26]/15 p-5 flex flex-col gap-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#092D26]">
                  Specify Quote Quantity
                </span>
                <span className="text-xs font-medium text-[#092D26]">
                  Pricing: Request Quote
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="pdp-qty"
                    className="block text-xs font-medium text-[#111312]/75 mb-1.5"
                  >
                    Quantity
                  </label>
                  <input
                    id="pdp-qty"
                    type="number"
                    min={1}
                    step="any"
                    required
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="w-full border border-[#092D26]/20 px-3 py-2 text-sm tabular-nums text-[#111312] bg-[#F7F4ED]/40 rounded-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="pdp-unit"
                    className="block text-xs font-medium text-[#111312]/75 mb-1.5"
                  >
                    Measurement Unit
                  </label>
                  <select
                    id="pdp-unit"
                    value={unit}
                    onChange={(e) => setUnit(e.target.value as MeasurementUnit)}
                    className="w-full border border-[#092D26]/20 px-3 py-2 text-sm text-[#111312] bg-[#F7F4ED]/40 rounded-sm"
                  >
                    {product.allowedUnits.map((u) => (
                      <option key={u} value={u}>
                        {u}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="pdp-note"
                  className="block text-xs font-medium text-[#111312]/75 mb-1.5"
                >
                  Finish / Customization Note (Optional)
                </label>
                <input
                  id="pdp-note"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. Smoked emerald glass, champagne gold collar..."
                  className="w-full border border-[#092D26]/20 px-3 py-2 text-xs text-[#111312] bg-[#F7F4ED]/40 rounded-sm"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#092D26] text-[#F7F4ED] hover:bg-[#061E19] px-5 py-3 text-xs font-semibold rounded-sm transition-colors cursor-pointer"
                >
                  {justAdded ? (
                    <>
                      <Check className="w-4 h-4 text-[#C9A96E]" aria-hidden="true" />
                      <span>Added to Quote Basket</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4 text-[#C9A96E]" aria-hidden="true" />
                      <span>Add to Quote Basket</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onGoToPrivateLabel(product)}
                  className="inline-flex items-center justify-center border border-[#092D26]/25 text-[#092D26] hover:border-[#092D26] px-4 py-3 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  Private-Label Brief
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
