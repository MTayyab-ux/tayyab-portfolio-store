'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { publicStoreFaqItems, type StoreFaqItem } from '../data/faq';

type FaqItemProps = {
  item: StoreFaqItem;
  isOpen: boolean;
  onToggle: () => void;
};

const FaqItem = ({ item, isOpen, onToggle }: FaqItemProps) => {
  const answerId = `faq-answer-${item.id}`;

  return (
    <motion.article
      layout
      className={`overflow-hidden border transition-colors duration-300 ${
        isOpen ? 'border-[#A855F7]/30 bg-[#A855F7]/[0.035]' : 'border-black/[0.075] bg-white'
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={answerId}
        className="flex w-full items-center justify-between gap-6 px-5 py-5 text-left md:px-6"
      >
        <span className="text-base font-medium leading-snug text-[#130321] md:text-lg">{item.question}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className={`flex h-9 w-9 shrink-0 items-center justify-center ${isOpen ? 'bg-[#A855F7] text-white' : 'bg-[#A855F7]/8 text-[#6d28d9]'}`}
        >
          {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={answerId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              height: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
              opacity: { duration: 0.25 },
            }}
          >
            <p className="px-5 pb-6 pr-16 text-sm leading-relaxed text-[#716979] md:px-6 md:pr-20 md:text-base">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
};

const faqColumns = [
  publicStoreFaqItems.filter((_, index) => index % 2 === 0),
  publicStoreFaqItems.filter((_, index) => index % 2 === 1),
];

const StoreFaq = () => {
  const [openItem, setOpenItem] = useState<string | null>(publicStoreFaqItems[0]?.id ?? null);

  return (
    <section id="store-faq" className="relative scroll-mt-16 overflow-hidden bg-white px-6 pb-20 pt-4 md:px-12 md:pb-28 md:pt-8">
      <div className="pointer-events-none absolute right-[-10%] top-[10%] h-96 w-96 rounded-full bg-[#A855F7]/6 blur-[130px]" />
      <div className="relative mx-auto max-w-[1380px]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 md:mb-14"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#A855F7]">What to know</p>
          <h2 className="max-w-5xl text-[clamp(2.75rem,6.5vw,6rem)] font-semibold leading-[0.87] tracking-[-0.05em] text-[#130321]">
            Frequently Asked
            <span className="block text-[#A855F7]">Questions</span>
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#716979] md:text-lg">
            Clear answers about the PSD designs included in the current complete collection.
          </p>
        </motion.div>

        <div className="grid gap-4 lg:grid-cols-2 lg:items-start lg:gap-5">
          {faqColumns.map((column, columnIndex) => (
            <div key={columnIndex} className="flex flex-col gap-4">
              {column.map((item) => (
                <FaqItem
                  key={item.id}
                  item={item}
                  isOpen={openItem === item.id}
                  onToggle={() => setOpenItem((current) => (current === item.id ? null : item.id))}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StoreFaq;
