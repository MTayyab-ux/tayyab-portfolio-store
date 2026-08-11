import { completePsdCollection } from './products';

export type StoreFaqItem = {
  id: string;
  question: string;
  answer: string;
  publiclyVisible?: boolean;
};

export const storeFaqItems: StoreFaqItem[] = [
  {
    id: 'photoshop-compatibility',
    question: 'Which software will I need to use the PSD files?',
    answer: 'The assets are designed as PSD files for Adobe Photoshop. Exact minimum-version compatibility will be confirmed before purchasing is enabled.',
  },
  {
    id: 'editable-layered',
    question: 'Are the PSD designs editable and layered?',
    answer: 'The collection is prepared as editable, layered Photoshop resources. Final source-file checks must be completed before purchasing is enabled.',
  },
  {
    id: 'collection-contents',
    question: 'What does the Complete PSD Collection include?',
    answer: `It includes all ${completePsdCollection.productCount} PSD designs shown in the current collection grid at the time of purchase.`,
  },
  {
    id: 'future-psds',
    question: 'Are future PSD additions included in the bundle?',
    answer: 'No. The Complete PSD Collection represents the designs available at purchase time. Later PSD releases are separate and are not promised as automatic additions.',
  },
  {
    id: 'framer-templates',
    publiclyVisible: false,
    question: 'When will Framer Templates be available?',
    answer: 'Framer Templates are currently in development. They are previewed on this page but have no active pricing, purchasing, or notification functionality yet.',
  },
  {
    id: 'framer-components',
    publiclyVisible: false,
    question: 'Are Framer Components available to purchase?',
    answer: 'Not yet. Framer Components are a planned product category and remain clearly marked as Coming Soon until they are ready.',
  },
];

export const publicStoreFaqItems = storeFaqItems.filter((item) => item.publiclyVisible !== false);
