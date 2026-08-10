import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProductDetailPage from '../components/ProductDetailPage';
import { getProductBySlug, getProductSlugs } from '../data/products';
import { resolveProductWithGallery } from '../data/gallery-manifest';

type ProductRouteProps = {
  params: Promise<{ slug: string }>;
};

export const generateStaticParams = () =>
  getProductSlugs().map((slug) => ({ slug }));

export async function generateMetadata({ params }: ProductRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: 'Product Not Found | Tayyab Shabbir' };
  }

  return {
    title: `${product.title} | Design Assets`,
    description: product.shortDescription,
  };
}

export default async function ProductRoutePage({ params }: ProductRouteProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailPage product={resolveProductWithGallery(product)} />;
}
