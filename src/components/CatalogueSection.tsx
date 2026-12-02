import {Plus, Search, SlidersHorizontal, X} from 'lucide-react';
import {PRODUCT_CATEGORIES} from '../data/catalogueData';
import {
  CollectionName,
  Product,
  ProductCategory,
} from '../types/catalogue';
import {ProductVisual} from './ProductVisual';

interface CatalogueSectionProps {
  products: Product[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: ProductCategory | 'All';
  onCategoryChange: (cat: ProductCategory | 'All') => void;
  selectedCollection: CollectionName | 'All';
  onCollectionChange: (col: CollectionName | 'All') => void;
  onInspectProduct: (product: Product) => void;
  onQuickAddToQuote: (product: Product) => void;
}

const COLLECTION_OPTIONS: (CollectionName | 'All')[] = [
  'All',
  'Signature Ouds & Oils',
  'Architectural Glass',
  'Precision Hardware',
  'Bespoke Coffrets',
];

export function CatalogueSection({
  products,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedCollection,
  onCollectionChange,
  onInspectProduct,
  onQuickAddToQuote,
}: CatalogueSectionProps) {
  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'All' ||
    selectedCollection !== 'All';

  const clearAllFilters = () => {
    onSearchChange('');
    onCategoryChange('All');
    onCollectionChange('All');
  };

  return (
    <section
      id="catalogue"
      className="py-16 lg:py-20 bg-[#F7F4ED] text-[#111312]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#092D26]/12">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#092D26]/70 mb-2">
              Digital Demonstration Catalogue
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#092D26] tracking-tight">
              Wholesale Components &amp; Fragrance Bases
            </h2>
          </div>
          <p className="text-sm text-[#111312]/70 max-w-md leading-relaxed">
            All codes, specifications, and photographs represent fictional
            demonstration items. Select any component to inspect details or add
            quantities to your wholesale quotation request.
          </p>
        </div>

        {/* Search & Filtering Toolbar */}
        <div className="py-6 flex flex-col gap-5 border-b border-[#092D26]/12">
          <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
            {/* Search Input */}
            <div className="relative flex-1 max-w-xl">
              <Search
                className="w-4 h-4 text-[#092D26]/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search by product name or sample code (e.g. HD-DEMO-BTL-01)..."
                aria-label="Search products by name or sample code"
                className="w-full bg-white border border-[#092D26]/20 pl-10 pr-10 py-2.5 text-sm text-[#111312] placeholder:text-[#111312]/45 rounded-sm focus:border-[#092D26]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search query"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#111312]/50 hover:text-[#092D26]"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Collection Filter & Results Counter */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <SlidersHorizontal
                  className="w-4 h-4 text-[#092D26]/70"
                  aria-hidden="true"
                />
                <label
                  htmlFor="collection-select"
                  className="text-xs font-medium text-[#111312]/70 whitespace-nowrap"
                >
                  Collection:
                </label>
                <select
                  id="collection-select"
                  value={selectedCollection}
                  onChange={(e) =>
                    onCollectionChange(e.target.value as CollectionName | 'All')
                  }
                  className="bg-white border border-[#092D26]/20 px-3 py-2 text-xs font-medium text-[#092D26] rounded-sm"
                >
                  {COLLECTION_OPTIONS.map((col) => (
                    <option key={col} value={col}>
                      {col === 'All' ? 'All Collections' : col}
                    </option>
                  ))}
                </select>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="text-xs font-medium text-[#092D26] underline underline-offset-4 hover:text-[#C9A96E] px-2 py-1.5 cursor-pointer whitespace-nowrap"
                >
                  Clear Filters
                </button>
              )}

              <span className="text-xs font-mono tabular-nums text-[#111312]/65 ml-auto lg:ml-2 whitespace-nowrap">
                {products.length} {products.length === 1 ? 'item' : 'items'}
              </span>
            </div>
          </div>

          {/* Category Segmented Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter catalogue by product category"
            className="flex items-center gap-2 overflow-x-auto pb-1"
          >
            {(['All', ...PRODUCT_CATEGORIES] as const).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(cat)}
                  className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                    active
                      ? 'bg-[#092D26] text-[#F7F4ED] border-[#092D26]'
                      : 'bg-white text-[#111312]/80 border-[#092D26]/15 hover:border-[#092D26]/45 hover:text-[#092D26]'
                  }`}
                >
                  {cat === 'All' ? 'All Categories' : cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid or Empty State */}
        {products.length === 0 ? (
          <div className="py-16 text-center border border-[#092D26]/12 bg-white mt-8 px-6">
            <p className="font-serif text-2xl text-[#092D26] mb-2">
              No demonstration items match your current filter
            </p>
            <p className="text-sm text-[#111312]/65 mb-6 max-w-md mx-auto">
              Try clearing your search term or switching to another category or
              collection.
            </p>
            <button
              type="button"
              onClick={clearAllFilters}
              className="bg-[#092D26] text-[#F7F4ED] px-5 py-2.5 text-xs font-medium rounded-sm hover:bg-[#061E19] transition-colors cursor-pointer"
            >
              Reset Catalogue Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-8">
            {products.map((product) => (
              <article
                key={product.id}
                className="group bg-white border border-[#092D26]/12 hover:border-[#092D26]/35 transition-all duration-200 flex flex-col"
              >
                {/* Uniform 4:3 Visual Lead */}
                <button
                  type="button"
                  onClick={() => onInspectProduct(product)}
                  aria-label={`Inspect ${product.name}`}
                  className="block w-full aspect-[4/3] overflow-hidden border-b border-[#092D26]/10 cursor-pointer text-left"
                >
                  <ProductVisual
                    imageKey={product.imageKey}
                    blueprintKind={product.blueprintKind}
                    sampleCode={product.sampleCode}
                    productName={product.name}
                    mode={product.leadVisual}
                    finishSwatches={product.finishSwatches}
                    className="w-full h-full group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </button>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    {/* Zero-Pill Unboxed Metadata */}
                    <div className="flex items-center gap-2 text-xs text-[#111312]/60 mb-2">
                      <span className="font-mono text-[#092D26]">
                        {product.sampleCode}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{product.category}</span>
                    </div>

                    <h3 className="font-serif text-xl font-semibold text-[#111312] leading-snug mb-1.5">
                      <button
                        type="button"
                        onClick={() => onInspectProduct(product)}
                        className="text-left hover:text-[#092D26] transition-colors cursor-pointer"
                      >
                        {product.name}
                      </button>
                    </h3>

                    <p className="text-xs text-[#111312]/70 leading-relaxed">
                      {product.subtitle}
                    </p>
                  </div>

                  {/* Baseline Row: Request Quote (No fabricated prices) + Actions */}
                  <div className="pt-4 border-t border-[#092D26]/10 flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-[#092D26]">
                      Request Quote
                    </span>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onInspectProduct(product)}
                        className="px-3 py-2 text-xs font-medium text-[#092D26] border border-[#092D26]/20 hover:border-[#092D26] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Details
                      </button>
                      <button
                        type="button"
                        onClick={() => onQuickAddToQuote(product)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#092D26] text-[#F7F4ED] hover:bg-[#061E19] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Plus className="w-3.5 h-3.5 text-[#C9A96E]" aria-hidden="true" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
