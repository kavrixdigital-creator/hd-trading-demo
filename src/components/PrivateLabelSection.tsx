import {Check, FileText, MessageSquareText} from 'lucide-react';
import {useEffect, useState} from 'react';
import {MeasurementUnit, PrivateLabelBrief, Product} from '../types/catalogue';

interface PrivateLabelSectionProps {
  preselectedProduct: Product | null;
  onSubmitBrief: (brief: PrivateLabelBrief, openWhatsApp: boolean) => void;
}

const FRAGRANCE_OPTIONS = [
  'Oud & Resins',
  'Floral & Citrus',
  'Amber & Musk',
  'Woody Aromatic',
  'Custom Accord Brief',
  'Hardware & Packaging Only',
];

const BOTTLE_OPTIONS = [
  '100ml Heavy-Base Square Flacon',
  '50ml Cylindrical Atelier Bottle',
  '15ml Discovery Pocket Vial',
  '10ml Refillable Travel Case',
  'Custom Mold Consultation',
];

const CLOSURE_OPTIONS = [
  'FEA 15 Crimp Pump + Magnetic Zamac Cap',
  'FEA 15 Crimp Pump + Stepped Crown Cap',
  '18-415 Screw-Neck Refillable Pump',
  'Apothecary Pipette Dropper',
  'No Hardware Required',
];

const PACKAGING_OPTIONS = [
  'Signature Rigid Magnetic Coffret',
  'Two-Piece Telescopic Shoulder Box',
  'Foil-Stamped Folding Carton',
  'Multi-Vial Discovery Presentation Box',
  'Bulk Transit Packaging Only',
];

const BRANDING_FINISHES = [
  'Champagne Gold Foil',
  'Blind Debossing',
  'Glass Screen Printing',
  'Custom Suede / EVA Insert',
  'Metallic Neck Plaque',
  'Batch & Label Application',
];

const UNITS: MeasurementUnit[] = ['Sets', 'Pieces', 'Cartons', 'Kg', 'Liters'];

export function PrivateLabelSection({
  preselectedProduct,
  onSubmitBrief,
}: PrivateLabelSectionProps) {
  const [conceptName, setConceptName] = useState('');
  const [contactAlias, setContactAlias] = useState('');
  const [fragranceFamily, setFragranceFamily] = useState(FRAGRANCE_OPTIONS[0]);
  const [bottleStyle, setBottleStyle] = useState(BOTTLE_OPTIONS[0]);
  const [closureSpec, setClosureSpec] = useState(CLOSURE_OPTIONS[0]);
  const [packagingType, setPackagingType] = useState(PACKAGING_OPTIONS[0]);
  const [approximateQuantity, setApproximateQuantity] = useState('1000');
  const [unit, setUnit] = useState<MeasurementUnit>('Sets');
  const [brandingFinish, setBrandingFinish] = useState<string[]>([
    'Champagne Gold Foil',
    'Custom Suede / EVA Insert',
  ]);
  const [notes, setNotes] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  useEffect(() => {
    if (!preselectedProduct) return;
    if (preselectedProduct.category === 'Fragrance Oils') {
      setFragranceFamily('Custom Accord Brief');
      setNotes(
        `Reference oil concept: ${preselectedProduct.sampleCode} (${preselectedProduct.name}).`
      );
    } else if (preselectedProduct.category === 'Perfume Bottles') {
      setBottleStyle(preselectedProduct.name);
      setNotes(
        `Reference bottle concept: ${preselectedProduct.sampleCode} (${preselectedProduct.name}).`
      );
    } else if (preselectedProduct.category === 'Packaging') {
      setPackagingType(preselectedProduct.name);
      setNotes(
        `Reference packaging concept: ${preselectedProduct.sampleCode} (${preselectedProduct.name}).`
      );
    } else {
      setClosureSpec(preselectedProduct.name);
      setNotes(
        `Reference hardware concept: ${preselectedProduct.sampleCode} (${preselectedProduct.name}).`
      );
    }
  }, [preselectedProduct]);

  const toggleFinish = (finish: string) => {
    setBrandingFinish((prev) =>
      prev.includes(finish)
        ? prev.filter((item) => item !== finish)
        : [...prev, finish]
    );
  };

  const buildBrief = (): PrivateLabelBrief => ({
    conceptName: conceptName.trim() || 'Untitled Private-Label Concept (Demo)',
    contactAlias: contactAlias.trim() || 'Concept Brand Desk',
    fragranceFamily,
    bottleStyle,
    closureSpec,
    packagingType,
    approximateQuantity: approximateQuantity.trim() || '1000',
    unit,
    brandingFinish,
    notes: notes.trim(),
  });

  const handleSubmit = (openWhatsApp: boolean) => {
    const brief = buildBrief();
    onSubmitBrief(brief, openWhatsApp);
    setSubmittedNotice(true);
    setTimeout(() => setSubmittedNotice(false), 3500);
  };

  return (
    <section
      id="private-label"
      className="py-16 lg:py-24 bg-[#EFE9DC] text-[#111312] border-t border-[#092D26]/12"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Editorial Guide */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#092D26]/75 mb-2">
              Private-Label Configurator
            </p>
            <h2
              className="font-serif text-3xl sm:text-4xl font-medium text-[#092D26] leading-tight mb-4"
              style={{textWrap: 'balance'}}
            >
              Specify Your Bespoke Fragrance &amp; Packaging Brief
            </h2>
            <p className="text-sm leading-relaxed text-[#111312]/75 mb-6">
              Built for emerging fragrance houses and retail buyers preparing
              turnkey OEM concepts. Outline your olfactive direction, vessel
              silhouette, closure specification, and surface decoration to
              generate a structured quotation brief.
            </p>

            <div className="bg-[#092D26] text-[#F7F4ED] p-6 border border-[#C9A96E]/30 space-y-4">
              <p className="text-xs font-mono uppercase tracking-wider text-[#C9A96E]">
                Concept Demo Privacy Notice
              </p>
              <p className="text-xs leading-relaxed text-[#F7F4ED]/80">
                Please enter fictional or illustrative brand labels only. This
                form operates strictly inside your local browser session and does
                not collect real personal details, calculate actual wholesale
                prices, or place live manufacturing orders.
              </p>
              <div className="pt-3 border-t border-[#C9A96E]/20 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="block text-[#C9A96E] font-medium mb-0.5">
                    Pricing Model
                  </span>
                  <span className="text-[#F7F4ED]/80">Request Quote</span>
                </div>
                <div>
                  <span className="block text-[#C9A96E] font-medium mb-0.5">
                    Output Format
                  </span>
                  <span className="text-[#F7F4ED]/80">
                    WhatsApp Text + Dashboard Log
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit(true);
            }}
            className="lg:col-span-7 bg-white border border-[#092D26]/15 p-6 sm:p-8 flex flex-col gap-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="pl-concept-name"
                  className="block text-xs font-medium text-[#092D26] mb-1.5"
                >
                  Concept / Brand Name (Demo)
                </label>
                <input
                  id="pl-concept-name"
                  type="text"
                  value={conceptName}
                  onChange={(e) => setConceptName(e.target.value)}
                  placeholder="e.g. Maison Lumiere Concept"
                  className="w-full border border-[#092D26]/20 px-3 py-2.5 text-sm bg-[#F7F4ED]/35 rounded-sm"
                />
              </div>
              <div>
                <label
                  htmlFor="pl-contact-alias"
                  className="block text-xs font-medium text-[#092D26] mb-1.5"
                >
                  Buyer Role / Alias (Demo)
                </label>
                <input
                  id="pl-contact-alias"
                  type="text"
                  value={contactAlias}
                  onChange={(e) => setContactAlias(e.target.value)}
                  placeholder="e.g. Creative Director (Sample)"
                  className="w-full border border-[#092D26]/20 px-3 py-2.5 text-sm bg-[#F7F4ED]/35 rounded-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="pl-fragrance"
                  className="block text-xs font-medium text-[#092D26] mb-1.5"
                >
                  Fragrance Preference
                </label>
                <select
                  id="pl-fragrance"
                  value={fragranceFamily}
                  onChange={(e) => setFragranceFamily(e.target.value)}
                  className="w-full border border-[#092D26]/20 px-3 py-2.5 text-sm bg-[#F7F4ED]/35 rounded-sm"
                >
                  {FRAGRANCE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="pl-bottle"
                  className="block text-xs font-medium text-[#092D26] mb-1.5"
                >
                  Bottle Type &amp; Capacity
                </label>
                <select
                  id="pl-bottle"
                  value={bottleStyle}
                  onChange={(e) => setBottleStyle(e.target.value)}
                  className="w-full border border-[#092D26]/20 px-3 py-2.5 text-sm bg-[#F7F4ED]/35 rounded-sm"
                >
                  {BOTTLE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="pl-closure"
                  className="block text-xs font-medium text-[#092D26] mb-1.5"
                >
                  Closure &amp; Atomizer Spec
                </label>
                <select
                  id="pl-closure"
                  value={closureSpec}
                  onChange={(e) => setClosureSpec(e.target.value)}
                  className="w-full border border-[#092D26]/20 px-3 py-2.5 text-sm bg-[#F7F4ED]/35 rounded-sm"
                >
                  {CLOSURE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="pl-packaging"
                  className="block text-xs font-medium text-[#092D26] mb-1.5"
                >
                  Packaging Architecture
                </label>
                <select
                  id="pl-packaging"
                  value={packagingType}
                  onChange={(e) => setPackagingType(e.target.value)}
                  className="w-full border border-[#092D26]/20 px-3 py-2.5 text-sm bg-[#F7F4ED]/35 rounded-sm"
                >
                  {PACKAGING_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="pl-qty"
                  className="block text-xs font-medium text-[#092D26] mb-1.5"
                >
                  Approximate Quantity
                </label>
                <input
                  id="pl-qty"
                  type="number"
                  min={1}
                  value={approximateQuantity}
                  onChange={(e) => setApproximateQuantity(e.target.value)}
                  className="w-full border border-[#092D26]/20 px-3 py-2.5 text-sm tabular-nums bg-[#F7F4ED]/35 rounded-sm"
                />
              </div>
              <div>
                <label
                  htmlFor="pl-unit"
                  className="block text-xs font-medium text-[#092D26] mb-1.5"
                >
                  Measurement Unit
                </label>
                <select
                  id="pl-unit"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value as MeasurementUnit)}
                  className="w-full border border-[#092D26]/20 px-3 py-2.5 text-sm bg-[#F7F4ED]/35 rounded-sm"
                >
                  {UNITS.map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Branding & Decoration Needs */}
            <div>
              <span className="block text-xs font-medium text-[#092D26] mb-2">
                Branding &amp; Decoration Requirements
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {BRANDING_FINISHES.map((finish) => {
                  const selected = brandingFinish.includes(finish);
                  return (
                    <button
                      key={finish}
                      type="button"
                      onClick={() => toggleFinish(finish)}
                      aria-pressed={selected}
                      className={`px-3 py-2 text-xs font-medium text-left border rounded-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#092D26] text-[#F7F4ED] border-[#092D26]'
                          : 'bg-[#F7F4ED]/40 text-[#111312]/80 border-[#092D26]/15 hover:border-[#092D26]/45'
                      }`}
                    >
                      <span className="truncate">{finish}</span>
                      {selected && (
                        <Check
                          className="w-3.5 h-3.5 text-[#C9A96E] shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="pl-notes"
                className="block text-xs font-medium text-[#092D26] mb-1.5"
              >
                Additional Concept Notes (Optional)
              </label>
              <textarea
                id="pl-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Specify desired glass tint, insert color, or bottle capacity mix..."
                className="w-full border border-[#092D26]/20 px-3 py-2.5 text-xs bg-[#F7F4ED]/35 rounded-sm"
              />
            </div>

            {submittedNotice && (
              <div
                role="status"
                className="bg-[#092D26]/8 border border-[#092D26]/25 px-4 py-3 text-xs text-[#092D26] font-medium"
              >
                Demonstration brief recorded in the Customer Enquiry Dashboard.
              </div>
            )}

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#092D26] text-[#F7F4ED] hover:bg-[#061E19] px-5 py-3 text-xs font-semibold rounded-sm transition-colors cursor-pointer"
              >
                <MessageSquareText
                  className="w-4 h-4 text-[#C9A96E]"
                  aria-hidden="true"
                />
                <span>Generate WhatsApp Preview &amp; Save</span>
              </button>
              <button
                type="button"
                onClick={() => handleSubmit(false)}
                className="inline-flex items-center justify-center gap-2 border border-[#092D26]/25 text-[#092D26] hover:border-[#092D26] px-5 py-3 text-xs font-medium rounded-sm transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Log to Demo Dashboard</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
