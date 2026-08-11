'use client';

import { motion } from 'framer-motion';
import { Bot, GraduationCap, Grid2X2, Lightbulb, Wrench } from 'lucide-react';
import { psdCategoryOptions } from '../data/products';
import type { PsdCategoryFilter } from '../types';

type CategoryNavigationProps = {
  activeCategory: PsdCategoryFilter;
  onCategoryChange: (category: PsdCategoryFilter) => void;
};

const categoryIcons = {
  all: Grid2X2,
  'Design Education': GraduationCap,
  'Resources & Tools': Wrench,
  'AI & Prompts': Bot,
  'Creator Content': Lightbulb,
} satisfies Record<PsdCategoryFilter, typeof Grid2X2>;

const CategoryNavigation = ({ activeCategory, onCategoryChange }: CategoryNavigationProps) => {
  return (
    <section id="product-categories" className="relative scroll-mt-16 bg-white px-4 pb-14 pt-8 md:px-8 md:pb-18 md:pt-10">
      <div className="pointer-events-none absolute left-1/2 top-0 h-36 w-[70%] -translate-x-1/2 rounded-full bg-[#A855F7]/5 blur-[80px]" />
      <motion.nav
        aria-label="PSD library categories"
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto flex max-w-[1120px] snap-x snap-mandatory items-center gap-1.5 overflow-x-auto rounded-[18px] border border-black/[0.06] bg-white p-1.5 shadow-[0_18px_42px_-32px_rgba(13,2,25,0.42)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {psdCategoryOptions.map((category) => {
          const Icon = categoryIcons[category.id];
          const isActive = category.id === activeCategory;
          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={isActive}
              aria-controls="psd-product-grid"
              onClick={() => onCategoryChange(category.id)}
              className={`flex min-h-12 shrink-0 snap-start items-center justify-center gap-2.5 rounded-[15px] px-4 text-sm font-medium transition-colors sm:flex-1 sm:px-5 ${
                isActive
                  ? 'bg-[#A855F7] text-white shadow-[0_10px_25px_-12px_rgba(168,85,247,0.9)]'
                  : 'text-[#554d60] hover:bg-[#A855F7]/7 hover:text-[#130321]'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" strokeWidth={1.8} />
              <span className="whitespace-nowrap">{category.label}</span>
            </button>
          );
        })}
      </motion.nav>
    </section>
  );
};

export default CategoryNavigation;
