export type PsdGalleryConfig = {
  folder: string;
  coverFilename: string;
};

export type PsdCategory =
  | 'Design Education'
  | 'Resources & Tools'
  | 'AI & Prompts'
  | 'Creator Content';

export type PsdCategoryFilter = 'all' | PsdCategory;

export type PsdCategoryOption = {
  id: PsdCategoryFilter;
  label: string;
};

export type PsdPublicationStatus = 'published' | 'draft';

export type PsdAssetReadiness = 'complete-carousel' | 'cover-only' | 'needs-review';

export type PsdProduct = {
  title: string;
  slug: string;
  previewImage: string;
  gallery: PsdGalleryConfig;
  category: PsdCategory;
  visualSeries?: string;
  publicationStatus: PsdPublicationStatus;
  assetReadiness: PsdAssetReadiness;
  includedInCollection: boolean;
  previewPosition?: string;
  price: number;
  originalPrice?: number;
  shortDescription: string;
  fullDescription: string;
  badge: 'PSD';
  fileFormat: string;
  dimensions: string;
  resolution: string;
  colorMode: string;
  software: string;
  fileSize: string;
  isEditable: boolean;
  isLayered: boolean;
  includedFeatures: string[];
  purchaseUrl?: string;
  checkoutId?: string;
};

export type PsdProductWithGallery = PsdProduct & {
  galleryImages: string[];
};

export type PsdCollectionBundle = {
  title: string;
  slug: string;
  previewImages: string[];
  shortDescription: string;
  price: number;
  originalPrice: number;
  productCount: number;
  collectionNote: string;
};
