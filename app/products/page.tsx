import type { Metadata } from 'next';
import ProductsPage from './components/ProductsPage';
import { resolveProductWithGallery } from './data/gallery-manifest';
import { psdProducts } from './data/products';

export const metadata: Metadata = {
  title: 'Carousel PSD Library | Tayyab Shabbir',
  description: 'Premium editable carousel PSD resources for design education, creator content, tools, and AI-led ideas.',
};

export default function ProductsRoutePage() {
  const productsWithGalleries = psdProducts.map(resolveProductWithGallery);

  return <ProductsPage products={productsWithGalleries} />;
}
