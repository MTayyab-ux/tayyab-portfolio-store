import type { Metadata } from 'next';
import {
  resolveCheckoutSelectionFromQuery,
  type CheckoutSearchQuery,
} from '@/checkout/checkout-selection';
import PurchaseSuccessPrototype from './components/PurchaseSuccessPrototype';

export const metadata: Metadata = {
  title: 'Purchase Success Prototype | Tayyab Shabbir',
  description: 'Prototype purchase confirmation for a selected PSD design or Complete PSD Collection.',
};

type PurchaseSuccessRouteProps = {
  searchParams: Promise<CheckoutSearchQuery>;
};

export default async function PurchaseSuccessRoutePage({ searchParams }: PurchaseSuccessRouteProps) {
  const query = await searchParams;
  const selection = resolveCheckoutSelectionFromQuery(query);

  return <PurchaseSuccessPrototype selection={selection} />;
}
