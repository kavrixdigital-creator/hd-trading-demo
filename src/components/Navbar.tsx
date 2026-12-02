import {Menu, ShoppingBag, X} from 'lucide-react';
import {useState} from 'react';

export type ActiveSection = 'catalogue' | 'collections' | 'private-label' | 'dashboard';

interface NavbarProps {
  basketCount: number;
  activeView: 'storefront' | 'dashboard';
  onNavigateSection: (section: ActiveSection) => void;
  onOpenBasket: () => void;
}

export function Navbar({
  basketCount,
  activeView,
  onNavigateSection,
  onOpenBasket,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: {id: ActiveSection; label: string}[] = [
    {id: 'catalogue', label: 'Catalogue'},
    {id: 'collections', label: 'Collections'},
    {id: 'private-label', label: 'Private Label'},
    {id: 'dashboard', label: 'Dashboard'},
  ];

  const handleLinkClick = (id: ActiveSection) => {
    setMobileOpen(false);
    onNavigateSection(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F7F4ED]/95 backdrop-blur-md border-b border-[#092D26]/12">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('catalogue')}
          className="font-serif text-2xl sm:text-[26px] font-semibold tracking-tight text-[#092D26] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#111312] transition-colors"
        >
          HD Trading
        </button>

        {/* Zone 2: Clean single-line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#111312]/75"
        >
          {navItems.map((item) => {
            const isDashboardActive =
              item.id === 'dashboard' && activeView === 'dashboard';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer hover:text-[#092D26] ${
                  isDashboardActive
                    ? 'text-[#092D26] font-semibold after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-[#C9A96E]'
                    : ''
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBasket}
            className="inline-flex items-center gap-2.5 bg-[#092D26] text-[#F7F4ED] hover:bg-[#061E19] px-4 py-2.5 text-xs font-medium tracking-wide rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-[#C9A96E]" aria-hidden="true" />
            <span>Quote Basket</span>
            <span className="tabular-nums text-[#C9A96E] font-mono">
              ({basketCount})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#092D26] border border-[#092D26]/20 rounded-sm"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-[#F7F4ED] border-t border-[#092D26]/12 px-4 py-4 flex flex-col gap-1"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className="w-full text-left px-3 py-3 text-sm font-medium text-[#092D26] hover:bg-[#EFE9DC] rounded-sm transition-colors"
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
