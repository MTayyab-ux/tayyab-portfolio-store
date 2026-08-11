'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { PsdProductWithGallery } from '../types';

type PsdProductCardProps = {
  product: PsdProductWithGallery;
  index: number;
  onPreview: (product: PsdProductWithGallery, trigger: HTMLButtonElement) => void;
};

const PsdProductCard = ({ product, index, onPreview }: PsdProductCardProps) => {
  return (
    <button
      type="button"
      onClick={(event) => onPreview(product, event.currentTarget)}
      aria-label={`Preview ${product.title} carousel`}
      aria-haspopup="dialog"
      className="group relative block aspect-[4/5] w-full min-w-0 overflow-hidden bg-[#130321] text-left focus-visible:z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A855F7]"
    >
      <motion.article
        data-product-slug={product.slug}
        initial={{ opacity: 0, scale: 0.985, filter: 'blur(7px)' }}
        whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        viewport={{ once: true, amount: 0.16 }}
        transition={{ duration: 0.7, delay: (index % 4) * 0.065, ease: [0.16, 1, 0.3, 1] }}
        className="relative h-full w-full overflow-hidden"
      >
        <img
          src={product.previewImage}
          alt={`${product.title} carousel cover`}
          style={{ objectPosition: product.previewPosition ?? '50% 50%' }}
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045] group-focus-visible:scale-[1.045]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-[#A855F7] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.13em] text-white shadow-[0_8px_18px_rgba(13,2,25,0.25)] sm:left-4 sm:top-4">
          {product.badge}
        </span>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0219]/95 via-[#0D0219]/15 to-transparent opacity-100 transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100" />
        <div className="absolute inset-x-0 bottom-0 translate-y-0 p-4 text-white transition-transform duration-500 md:translate-y-3 md:p-5 md:group-hover:translate-y-0 md:group-focus-visible:translate-y-0">
          <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#d8b4fe] sm:text-[10px]">{product.category}</p>
          <div className="mt-1.5 flex items-end justify-between gap-3">
            <h3 className="text-lg font-semibold leading-[1.05] tracking-[-0.025em] sm:text-xl">{product.title}</h3>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/25 bg-white/10 backdrop-blur-sm">
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
          <span className="mt-2 inline-block text-xs font-medium text-white/70">View Carousel</span>
        </div>
      </motion.article>
    </button>
  );
};

export default PsdProductCard;
