import type { Metadata } from 'next';
import CheckoutPrototype from './components/CheckoutPrototype';
import { resolveCheckoutSelectionFromQuery, type CheckoutSearchQuery } from './checkout-selection';

export const metadata: Metadata = {
  title: 'Checkout Prototype | Tayyab Shabbir',
  description: 'Review a selected PSD design or the current Complete PSD Collection.',
};

type CheckoutRouteProps = {
  searchParams: Promise<CheckoutSearchQuery>;
};

export default async function CheckoutRoutePage({ searchParams }: CheckoutRouteProps) {
  const query = await searchParams;
  const selection = resolveCheckoutSelectionFromQuery(query);

  return <CheckoutPrototype selection={selection} />;
}
