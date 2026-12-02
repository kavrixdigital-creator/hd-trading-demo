import {CheckCircle2, MessageSquareText, Trash2, X} from 'lucide-react';
import {useEffect} from 'react';
import {MeasurementUnit, QuoteBasketItem} from '../types/catalogue';

const ALL_UNITS: MeasurementUnit[] = ['Kg', 'Liters', 'Pieces', 'Cartons', 'Sets'];

interface QuoteBasketDrawerProps {
  isOpen: boolean;
  items: QuoteBasketItem[];
  onClose: () => void;
  onUpdateItem: (
    productId: string,
    patch: Partial<Pick<QuoteBasketItem, 'quantity' | 'unit' | 'note'>>
  ) => void;
  onRemoveItem: (productId: string) => void;
  onClearBasket: () => void;
  onOpenWhatsAppPreview: () => void;
  onSaveAsDemoEnquiry: () => void;
}

export function QuoteBasketDrawer({
  isOpen,
  items,
  onClose,
  onUpdateItem,
  onRemoveItem,
  onClearBasket,
  onOpenWhatsAppPreview,
  onSaveAsDemoEnquiry,
}: QuoteBasketDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Wholesale Quotation Basket"
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#F7F4ED] text-[#111312] h-full flex flex-col border-l border-[#C9A96E]/35 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#092D26] text-[#F7F4ED] px-6 py-5 flex items-center justify-between border-b border-[#C9A96E]/25">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-widest text-[#C9A96E]">
              Wholesale Quotation Basket
            </p>
            <h2 className="font-serif text-2xl font-medium mt-0.5">
              Selected Components ({items.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quotation basket"
            className="p-2 text-[#F7F4ED]/80 hover:text-[#C9A96E] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Item List */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4 border border-dashed border-[#092D26]/20 bg-white/70">
              <p className="font-serif text-2xl text-[#092D26] mb-2">
                Your quotation basket is empty
              </p>
              <p className="text-xs text-[#111312]/65 max-w-xs leading-relaxed mb-6">
                Select fragrance oils, flacons, closures, or packaging items
                from the demonstration catalogue to prepare a structured quote
                request.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="bg-[#092D26] text-[#F7F4ED] px-5 py-2.5 text-xs font-medium rounded-sm hover:bg-[#061E19] transition-colors cursor-pointer"
              >
                Browse Catalogue
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between text-xs text-[#111312]/65 pb-2 border-b border-[#092D26]/12">
                <span>Pricing Basis: Request Quote (No automated rates)</span>
                <button
                  type="button"
                  onClick={onClearBasket}
                  className="text-[#092D26] underline underline-offset-4 hover:text-[#C9A96E] cursor-pointer"
                >
                  Clear All
                </button>
              </div>

              {items.map((item) => (
                <div
                  key={item.productId}
                  className="bg-white border border-[#092D26]/15 p-4 flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-mono text-[#092D26]">
                        {item.sampleCode} · {item.category}
                      </p>
                      <h3 className="font-serif text-lg font-semibold text-[#111312]">
                        {item.name}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.productId)}
                      aria-label={`Remove ${item.name} from basket`}
                      className="p-1.5 text-[#111312]/50 hover:text-red-700 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor={`qty-${item.productId}`}
                        className="block text-[11px] font-medium text-[#111312]/70 mb-1"
                      >
                        Quantity
                      </label>
                      <input
                        id={`qty-${item.productId}`}
                        type="number"
                        min={1}
                        step="any"
                        value={item.quantity}
                        onChange={(e) =>
                          onUpdateItem(item.productId, {
                            quantity: Math.max(1, Number(e.target.value) || 1),
                          })
                        }
                        className="w-full border border-[#092D26]/20 px-2.5 py-1.5 text-sm tabular-nums bg-[#F7F4ED]/40 rounded-sm"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`unit-${item.productId}`}
                        className="block text-[11px] font-medium text-[#111312]/70 mb-1"
                      >
                        Unit
                      </label>
                      <select
                        id={`unit-${item.productId}`}
                        value={item.unit}
                        onChange={(e) =>
                          onUpdateItem(item.productId, {
                            unit: e.target.value as MeasurementUnit,
                          })
                        }
                        className="w-full border border-[#092D26]/20 px-2.5 py-1.5 text-sm bg-[#F7F4ED]/40 rounded-sm"
                      >
                        {ALL_UNITS.map((u) => (
                          <option key={u} value={u}>
                            {u}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor={`note-${item.productId}`}
                      className="block text-[11px] font-medium text-[#111312]/70 mb-1"
                    >
                      Specification Note
                    </label>
                    <input
                      id={`note-${item.productId}`}
                      type="text"
                      value={item.note}
                      onChange={(e) =>
                        onUpdateItem(item.productId, {note: e.target.value})
                      }
                      placeholder="Add finish, neck, or packaging note..."
                      className="w-full border border-[#092D26]/15 px-2.5 py-1.5 text-xs bg-[#F7F4ED]/40 rounded-sm"
                    />
                  </div>

                  <div className="pt-2 border-t border-[#092D26]/10 flex items-center justify-between text-xs">
                    <span className="text-[#111312]/60">Rate Valuation</span>
                    <span className="font-medium text-[#092D26]">
                      Request Quote
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {items.length > 0 && (
          <div className="bg-white border-t border-[#092D26]/15 p-6 flex flex-col gap-3">
            <div className="flex items-center justify-between text-xs pb-2">
              <span className="text-[#111312]/70">Estimated Total</span>
              <span className="font-semibold text-[#092D26]">
                Request Quote (Custom B2B Review)
              </span>
            </div>

            <button
              type="button"
              onClick={onOpenWhatsAppPreview}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#092D26] text-[#F7F4ED] hover:bg-[#061E19] px-5 py-3 text-xs font-semibold rounded-sm transition-colors cursor-pointer"
            >
              <MessageSquareText
                className="w-4 h-4 text-[#C9A96E]"
                aria-hidden="true"
              />
              <span>Preview WhatsApp Enquiry</span>
            </button>

            <button
              type="button"
              onClick={onSaveAsDemoEnquiry}
              className="w-full inline-flex items-center justify-center gap-2 border border-[#092D26]/25 text-[#092D26] hover:border-[#092D26] px-5 py-2.5 text-xs font-medium rounded-sm transition-colors cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Log to Demo Dashboard</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
