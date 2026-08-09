'use client';

import { motion } from 'framer-motion';
import { Boxes, FileImage, LayoutTemplate, PanelsTopLeft } from 'lucide-react';

const categories = [
  { label: 'All Products', icon: Boxes, active: true },
  { label: 'PSD Designs', icon: FileImage },
  { label: 'Framer Templates', icon: LayoutTemplate, soon: true },
  { label: 'Framer Components', icon: PanelsTopLeft, soon: true },
];

const CategoryNavigation = () => {
  return (
    <section id="product-categories" className="relative scroll-mt-16 bg-white px-4 pb-14 pt-8 md:px-8 md:pb-18 md:pt-10">
      <div className="pointer-events-none absolute left-1/2 top-0 h-36 w-[70%] -translate-x-1/2 rounded-full bg-[#A855F7]/5 blur-[80px]" />
      <motion.nav
        aria-label="Product categories"
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto flex max-w-[960px] snap-x snap-mandatory items-center gap-1.5 overflow-x-auto rounded-[18px] border border-black/[0.06] bg-white p-1.5 shadow-[0_18px_42px_-32px_rgba(13,2,25,0.42)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <button
              key={category.label}
              type="button"
              aria-current={category.active ? 'page' : undefined}
              disabled={category.soon}
              className={`flex min-h-12 shrink-0 snap-start items-center justify-center gap-2.5 rounded-[15px] px-4 text-sm font-medium transition-colors sm:flex-1 sm:px-5 ${
                category.active
                  ? 'bg-[#A855F7] text-white shadow-[0_10px_25px_-12px_rgba(168,85,247,0.9)]'
                  : category.soon
                    ? 'cursor-default text-[#554d60]'
                    : 'text-[#554d60] hover:bg-[#A855F7]/7 hover:text-[#130321]'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" strokeWidth={1.8} />
              <span className="whitespace-nowrap">{category.label}</span>
              {category.soon && (
                <span className="whitespace-nowrap rounded-full bg-[#A855F7] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.08em] text-white">
                  Coming soon
                </span>
              )}
            </button>
          );
        })}
      </motion.nav>
    </section>
  );
};

export default CategoryNavigation;
