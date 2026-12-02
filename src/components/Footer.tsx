import {ActiveSection} from './Navbar';

interface FooterProps {
  onNavigateSection: (section: ActiveSection) => void;
}

export function Footer({onNavigateSection}: FooterProps) {
  return (
    <footer className="bg-[#092D26] text-[#F7F4ED] border-t border-[#C9A96E]/25">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#C9A96E]/20">
          <div className="md:col-span-6">
            <p className="font-serif text-2xl font-semibold text-[#F7F4ED] mb-3">
              HD Trading
            </p>
            <p className="text-xs leading-relaxed text-[#F7F4ED]/75 max-w-lg">
              <strong className="text-[#C9A96E] font-medium">
                Unofficial Concept Demonstration:
              </strong>{' '}
              All product codes, descriptions, imagery, and sample enquiry
              records presented on this site are fictional demonstration
              content. No real wholesale pricing, stock availability, supplier
              affiliations, or order processing is implied.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C9A96E] mb-3">
              Navigation
            </p>
            <ul className="space-y-2 text-xs text-[#F7F4ED]/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('catalogue')}
                  className="hover:text-[#C9A96E] transition-colors cursor-pointer"
                >
                  Digital Catalogue
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('collections')}
                  className="hover:text-[#C9A96E] transition-colors cursor-pointer"
                >
                  Collections
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('private-label')}
                  className="hover:text-[#C9A96E] transition-colors cursor-pointer"
                >
                  Private-Label Brief
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('dashboard')}
                  className="hover:text-[#C9A96E] transition-colors cursor-pointer"
                >
                  Enquiry Dashboard
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C9A96E] mb-3">
              Demo Architecture
            </p>
            <p className="text-xs leading-relaxed text-[#F7F4ED]/75">
              Static client-side application using local browser storage only.
              Configured for repository{' '}
              <span className="font-mono text-[#F7F4ED]">hd-trading-demo</span>{' '}
              with noindex, nofollow metadata.
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] text-[#F7F4ED]/60">
          <span>
            HD Trading — Wholesale Fragrance &amp; Packaging Catalogue (Concept
            Demo)
          </span>
          <span>No real orders, payments, or WhatsApp messages transmitted</span>
        </div>
      </div>
    </footer>
  );
}
