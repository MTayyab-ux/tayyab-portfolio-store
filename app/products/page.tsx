import type { Metadata } from 'next';
import ProductsPage from './components/ProductsPage';

export const metadata: Metadata = {
  title: 'Design Assets | Tayyab Shabbir',
  description: 'Premium editable PSD resources for social media, branding, and content creation.',
};

export default function ProductsRoutePage() {
  return <ProductsPage />;
}
