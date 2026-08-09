export type PsdProduct = {
  title: string;
  slug: string;
  previewImage: string;
  galleryImages: string[];
  category: string;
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
