export type StoreFaqItem = {
  id: string;
  question: string;
  answer: string;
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
    answer: 'Yes. The current PSD catalog is structured around editable layouts with organized layers so text, imagery, colors, and other design elements can be customized.',
  },
  {
    id: 'collection-contents',
    question: 'What does the Complete PSD Collection include?',
    answer: 'It includes every individual PSD listed in the current store collection at the time the bundle is purchased.',
  },
  {
    id: 'future-psds',
    question: 'Are future PSD additions included in the bundle?',
    answer: 'No. The Complete PSD Collection represents the designs available at purchase time. Later PSD releases are separate and are not promised as automatic additions.',
  },
  {
    id: 'framer-templates',
    question: 'When will Framer Templates be available?',
    answer: 'Framer Templates are currently in development. They are previewed on this page but have no active pricing, purchasing, or notification functionality yet.',
  },
  {
    id: 'framer-components',
    question: 'Are Framer Components available to purchase?',
    answer: 'Not yet. Framer Components are a planned product category and remain clearly marked as Coming Soon until they are ready.',
  },
];
