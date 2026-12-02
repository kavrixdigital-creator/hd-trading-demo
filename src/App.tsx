import {useEffect, useMemo, useState} from 'react';
import {CatalogueSection} from './components/CatalogueSection';
import {DemoNoticeBar} from './components/DemoNoticeBar';
import {EnquiryDashboard} from './components/EnquiryDashboard';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {ActiveSection, Navbar} from './components/Navbar';
import {PrivateLabelSection} from './components/PrivateLabelSection';
import {ProductDetailModal} from './components/ProductDetailModal';
import {QuoteBasketDrawer} from './components/QuoteBasketDrawer';
import {WhatsAppPreviewModal} from './components/WhatsAppPreviewModal';
import {
  CATALOGUE_PRODUCTS,
  INITIAL_DEMO_ENQUIRIES,
} from './data/catalogueData';
import {
  CollectionName,
  EnquiryRecord,
  EnquiryStatus,
  MeasurementUnit,
  PrivateLabelBrief,
  Product,
  ProductCategory,
  QuoteBasketItem,
} from './types/catalogue';

const STORAGE_BASKET_KEY = 'hd_trading_demo_basket_v1';
const STORAGE_ENQUIRIES_KEY = 'hd_trading_demo_enquiries_v1';

function loadStoredBasket(): QuoteBasketItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_BASKET_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadStoredEnquiries(): EnquiryRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_ENQUIRIES_KEY);
    if (!raw) return INITIAL_DEMO_ENQUIRIES;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : INITIAL_DEMO_ENQUIRIES;
  } catch {
    return INITIAL_DEMO_ENQUIRIES;
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<'storefront' | 'dashboard'>(
    'storefront'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<
    ProductCategory | 'All'
  >('All');
  const [selectedCollection, setSelectedCollection] = useState<
    CollectionName | 'All'
  >('All');

  const [basket, setBasket] = useState<QuoteBasketItem[]>(loadStoredBasket);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>(
    loadStoredEnquiries
  );

  const [inspectedProduct, setInspectedProduct] = useState<Product | null>(null);
  const [basketOpen, setBasketOpen] = useState(false);
  const [whatsAppOpen, setWhatsAppOpen] = useState(false);
  const [activePrivateLabelPreview, setActivePrivateLabelPreview] = useState<
    PrivateLabelBrief | undefined
  >(undefined);
  const [privateLabelSeedProduct, setPrivateLabelSeedProduct] =
    useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_BASKET_KEY, JSON.stringify(basket));
    } catch {
      // Ignore storage quota issues in restricted environments
    }
  }, [basket]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_ENQUIRIES_KEY,
        JSON.stringify(enquiries)
      );
    } catch {
      // Ignore storage quota issues
    }
  }, [enquiries]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATALOGUE_PRODUCTS.filter((product) => {
      if (selectedCategory !== 'All' && product.category !== selectedCategory) {
        return false;
      }
      if (
        selectedCollection !== 'All' &&
        product.collection !== selectedCollection
      ) {
        return false;
      }
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.sampleCode.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.subtitle.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, selectedCategory, selectedCollection]);

  const scrollToElement = (id: string) => {
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
    });
  };

  const handleNavigateSection = (section: ActiveSection) => {
    if (section === 'dashboard') {
      setActiveView('dashboard');
      window.scrollTo({top: 0, behavior: 'smooth'});
      return;
    }

    if (activeView !== 'storefront') {
      setActiveView('storefront');
      setTimeout(() => scrollToElement(section), 60);
    } else {
      scrollToElement(section);
    }
  };

  const handleSelectCollectionCategory = (category: ProductCategory) => {
    setSelectedCategory(category);
    setSelectedCollection('All');
    scrollToElement('catalogue');
  };

  const addOrUpdateBasketItem = (
    product: Product,
    quantity: number,
    unit: MeasurementUnit,
    note: string
  ) => {
    setBasket((prev) => {
      const existing = prev.find((item) => item.productId === product.id);
      if (existing) {
        return prev.map((item) =>
          item.productId === product.id
            ? {
                ...item,
                quantity: item.quantity + quantity,
                unit,
                note: note.trim() || item.note,
              }
            : item
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          sampleCode: product.sampleCode,
          name: product.name,
          category: product.category,
          quantity,
          unit,
          note: note.trim(),
        },
      ];
    });
    showToast(`Added ${product.sampleCode} to Quote Basket`);
  };

  const handleUpdateBasketItem = (
    productId: string,
    patch: Partial<Pick<QuoteBasketItem, 'quantity' | 'unit' | 'note'>>
  ) => {
    setBasket((prev) =>
      prev.map((item) =>
        item.productId === productId ? {...item, ...patch} : item
      )
    );
  };

  const handleRemoveBasketItem = (productId: string) => {
    setBasket((prev) => prev.filter((item) => item.productId !== productId));
  };

  const createDemoEnquiry = (params: {
    clientConceptName: string;
    contactAlias: string;
    channel: 'Catalogue Quote' | 'Private Label Brief';
    items: QuoteBasketItem[];
    privateLabelBrief?: PrivateLabelBrief;
    summaryNote: string;
  }) => {
    const nextNum = 105 + enquiries.length;
    const today = new Date().toISOString().slice(0, 10);
    const newRecord: EnquiryRecord = {
      id: `enq-demo-${Date.now()}`,
      referenceCode: `HD-DEMO-2026-${nextNum}`,
      createdAt: today,
      clientConceptName: params.clientConceptName,
      contactAlias: params.contactAlias,
      channel: params.channel,
      status: 'New Enquiry',
      items: params.items,
      privateLabelBrief: params.privateLabelBrief,
      summaryNote: params.summaryNote,
      isSampleDemo: true,
    };
    setEnquiries((prev) => [newRecord, ...prev]);
    return newRecord;
  };

  const handleSaveBasketAsEnquiry = () => {
    if (basket.length === 0) return;
    const record = createDemoEnquiry({
      clientConceptName: 'Concept Trade Buyer (Sample)',
      contactAlias: 'Quote Basket Submission',
      channel: 'Catalogue Quote',
      items: [...basket],
      summaryNote: `${basket.length} catalogue item(s) logged from Quote Basket.`,
    });
    setBasketOpen(false);
    setActiveView('dashboard');
    window.scrollTo({top: 0, behavior: 'smooth'});
    showToast(`Logged ${record.referenceCode} to Enquiry Dashboard`);
  };

  const handleLogFromWhatsApp = (
    requesterLabel: string,
    generalNote: string
  ) => {
    const record = createDemoEnquiry({
      clientConceptName: requesterLabel || 'Concept Trade Buyer (Sample)',
      contactAlias: 'WhatsApp Preview Log',
      channel: activePrivateLabelPreview
        ? 'Private Label Brief'
        : 'Catalogue Quote',
      items: [...basket],
      privateLabelBrief: activePrivateLabelPreview,
      summaryNote:
        generalNote.trim() ||
        'Structured quotation request saved from WhatsApp Enquiry Preview.',
    });
    showToast(`Saved ${record.referenceCode} to Demo Dashboard`);
  };

  const handlePrivateLabelSubmit = (
    brief: PrivateLabelBrief,
    openWhatsApp: boolean
  ) => {
    createDemoEnquiry({
      clientConceptName: brief.conceptName,
      contactAlias: brief.contactAlias,
      channel: 'Private Label Brief',
      items: [...basket],
      privateLabelBrief: brief,
      summaryNote: `${brief.fragranceFamily} · ${brief.bottleStyle} (${brief.approximateQuantity} ${brief.unit})`,
    });
    setActivePrivateLabelPreview(brief);
    if (openWhatsApp) {
      setWhatsAppOpen(true);
    } else {
      showToast('Private-label brief logged to Enquiry Dashboard');
    }
  };

  const handleUpdateEnquiryStatus = (id: string, status: EnquiryStatus) => {
    setEnquiries((prev) =>
      prev.map((enq) => (enq.id === id ? {...enq, status} : enq))
    );
  };

  const handleResetDemo = () => {
    setEnquiries(INITIAL_DEMO_ENQUIRIES);
    showToast('Restored initial fictional demonstration enquiries');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4ED] text-[#111312]">
      <DemoNoticeBar />

      <Navbar
        basketCount={basket.length}
        activeView={activeView}
        onNavigateSection={handleNavigateSection}
        onOpenBasket={() => setBasketOpen(true)}
      />

      <main className="flex-1">
        {activeView === 'storefront' ? (
          <>
            <HeroSection
              onRequestQuoteClick={() => {
                if (basket.length > 0) {
                  setBasketOpen(true);
                } else {
                  scrollToElement('private-label');
                }
              }}
              onExploreCatalogueClick={() => scrollToElement('catalogue')}
              onSelectCollectionCategory={handleSelectCollectionCategory}
            />

            <CatalogueSection
              products={filteredProducts}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              selectedCollection={selectedCollection}
              onCollectionChange={setSelectedCollection}
              onInspectProduct={(p) => setInspectedProduct(p)}
              onQuickAddToQuote={(p) =>
                addOrUpdateBasketItem(p, p.defaultQty, p.defaultUnit, '')
              }
            />

            <PrivateLabelSection
              preselectedProduct={privateLabelSeedProduct}
              onSubmitBrief={handlePrivateLabelSubmit}
            />
          </>
        ) : (
          <EnquiryDashboard
            enquiries={enquiries}
            onUpdateStatus={handleUpdateEnquiryStatus}
            onResetDemo={handleResetDemo}
            onBackToCatalogue={() => {
              setActiveView('storefront');
              window.scrollTo({top: 0, behavior: 'smooth'});
            }}
          />
        )}
      </main>

      <Footer onNavigateSection={handleNavigateSection} />

      {/* Product Detail Experience Modal */}
      <ProductDetailModal
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
        onAddToBasket={addOrUpdateBasketItem}
        onGoToPrivateLabel={(p) => {
          setInspectedProduct(null);
          setPrivateLabelSeedProduct(p);
          handleNavigateSection('private-label');
        }}
      />

      {/* Wholesale Quotation Basket Slide-Over Drawer */}
      <QuoteBasketDrawer
        isOpen={basketOpen}
        items={basket}
        onClose={() => setBasketOpen(false)}
        onUpdateItem={handleUpdateBasketItem}
        onRemoveItem={handleRemoveBasketItem}
        onClearBasket={() => setBasket([])}
        onOpenWhatsAppPreview={() => {
          setBasketOpen(false);
          setActivePrivateLabelPreview(undefined);
          setWhatsAppOpen(true);
        }}
        onSaveAsDemoEnquiry={handleSaveBasketAsEnquiry}
      />

      {/* Structured WhatsApp Enquiry Preview Modal */}
      <WhatsAppPreviewModal
        isOpen={whatsAppOpen}
        items={basket}
        privateLabelBrief={activePrivateLabelPreview}
        onClose={() => setWhatsAppOpen(false)}
        onLogDemoEnquiry={handleLogFromWhatsApp}
      />

      {/* Accessible Non-Blocking Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 bg-[#092D26] text-[#F7F4ED] border border-[#C9A96E]/50 px-4 py-3 text-xs font-medium shadow-xl max-w-sm"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
