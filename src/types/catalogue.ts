export type ProductCategory =
  | 'Fragrance Oils'
  | 'Perfume Bottles'
  | 'Caps'
  | 'Atomizers'
  | 'Pumps'
  | 'Packaging';

export type CollectionName =
  | 'Signature Ouds & Oils'
  | 'Architectural Glass'
  | 'Precision Hardware'
  | 'Bespoke Coffrets';

export type MeasurementUnit = 'Kg' | 'Liters' | 'Pieces' | 'Cartons' | 'Sets';

export type EnquiryStatus =
  | 'New Enquiry'
  | 'Quotation Prepared'
  | 'Follow-up'
  | 'Confirmed';

export type StudioImageKey =
  | 'hero'
  | 'oil'
  | 'bottle'
  | 'cap'
  | 'pump'
  | 'packaging';

export type BlueprintKind =
  | 'apothecary-oil'
  | 'flacon-emerald'
  | 'flacon-cylinder'
  | 'cap-milled'
  | 'atomizer-travel'
  | 'pump-crimp'
  | 'coffret-rigid';

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface GallerySlide {
  id: string;
  title: string;
  mode: 'photo' | 'blueprint' | 'finish';
  caption: string;
}

export interface FinishSwatch {
  name: string;
  hex: string;
  finishCode: string;
}

export interface Product {
  id: string;
  sampleCode: string;
  name: string;
  category: ProductCategory;
  collection: CollectionName;
  subtitle: string;
  description: string;
  imageKey: StudioImageKey;
  blueprintKind: BlueprintKind;
  leadVisual: 'photo' | 'blueprint';
  specifications: ProductSpecification[];
  allowedUnits: MeasurementUnit[];
  defaultUnit: MeasurementUnit;
  defaultQty: number;
  gallerySlides: GallerySlide[];
  finishSwatches: FinishSwatch[];
}

export interface QuoteBasketItem {
  productId: string;
  sampleCode: string;
  name: string;
  category: ProductCategory;
  quantity: number;
  unit: MeasurementUnit;
  note: string;
}

export interface PrivateLabelBrief {
  conceptName: string;
  contactAlias: string;
  fragranceFamily: string;
  bottleStyle: string;
  closureSpec: string;
  packagingType: string;
  approximateQuantity: string;
  unit: MeasurementUnit;
  brandingFinish: string[];
  notes: string;
}

export interface EnquiryRecord {
  id: string;
  referenceCode: string;
  createdAt: string;
  clientConceptName: string;
  contactAlias: string;
  channel: 'Catalogue Quote' | 'Private Label Brief';
  status: EnquiryStatus;
  items: QuoteBasketItem[];
  privateLabelBrief?: PrivateLabelBrief;
  summaryNote: string;
  isSampleDemo: true;
}

export interface CollectionHighlight {
  id: string;
  name: CollectionName;
  categoryLink: ProductCategory | 'All';
  subtitle: string;
  description: string;
  imageKey: StudioImageKey;
  specHighlight: string;
}
