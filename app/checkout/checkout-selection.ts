import { getBundleBySlug, getProductBySlug } from '@/products/data/products';
import type { PsdCollectionBundle, PsdProduct } from '@/products/types';

export type CheckoutSelection =
  | { kind: 'product'; identifier: string; product: PsdProduct }
  | { kind: 'bundle'; identifier: string; bundle: PsdCollectionBundle };

type CheckoutIdentifiers = {
  product?: string;
  bundle?: string;
};

export type CheckoutSearchQuery = Record<string, string | string[] | undefined>;

export const resolveCheckoutSelection = ({ product, bundle }: CheckoutIdentifiers): CheckoutSelection | null => {
  if ((product && bundle) || (!product && !bundle)) {
    return null;
  }

  if (product) {
    const catalogProduct = getProductBySlug(product);
    return catalogProduct
      ? { kind: 'product', identifier: catalogProduct.slug, product: catalogProduct }
      : null;
  }

  const catalogBundle = bundle ? getBundleBySlug(bundle) : undefined;
  return catalogBundle
    ? { kind: 'bundle', identifier: catalogBundle.slug, bundle: catalogBundle }
    : null;
};

const getSingleValue = (value: string | string[] | undefined) =>
  typeof value === 'string' ? value : undefined;

export const resolveCheckoutSelectionFromQuery = (query: CheckoutSearchQuery) =>
  resolveCheckoutSelection({
    product: getSingleValue(query.product),
    bundle: getSingleValue(query.bundle),
  });
