'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight, Layers3, PencilRuler } from 'lucide-react';
import type { PsdProduct } from '../types';

type PsdProductCardProps = {
  product: PsdProduct;
  index: number;
};

const PsdProductCard = ({ product, index }: PsdProductCardProps) => {
  return (
    <Link
      href={`/products/${product.slug}`}
      aria-label={`View ${product.title}`}
      className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] focus-visible:ring-offset-4"
    >
      <motion.article
        data-product-slug={product.slug}
        initial={{ opacity: 0, y: 38, filter: 'blur(8px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, amount: 0.16 }}
        transition={{ duration: 0.75, delay: (index % 3) * 0.09, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -7 }}
        className="group flex h-full flex-col overflow-hidden border border-black/[0.07] bg-white shadow-[0_18px_45px_-34px_rgba(13,2,25,0.58)] transition-shadow duration-500 hover:shadow-[0_30px_62px_-34px_rgba(13,2,25,0.58)]"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-[#130321]">
          <img
            src={product.previewImage}
            alt={`${product.title} preview`}
            className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
          />
          <span className="absolute left-4 top-4 rounded-full bg-[#A855F7] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.13em] text-white shadow-lg">
            {product.badge}
          </span>
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0D0219]/65 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#A855F7]">{product.category}</p>
        <h3 className="mt-2 min-h-[3.6rem] text-[1.4rem] font-semibold leading-[1.12] tracking-[-0.025em] text-[#130321] sm:text-2xl">{product.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-[#6f6877]">{product.shortDescription}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {product.isEditable && (
            <span className="inline-flex items-center gap-1.5 bg-[#A855F7]/7 px-2.5 py-1.5 text-[11px] font-medium text-[#5f2b91]">
              <PencilRuler className="h-3.5 w-3.5" />
              Editable
            </span>
          )}
          {product.isLayered && (
            <span className="inline-flex items-center gap-1.5 bg-[#A855F7]/7 px-2.5 py-1.5 text-[11px] font-medium text-[#5f2b91]">
              <Layers3 className="h-3.5 w-3.5" />
              Layered
            </span>
          )}
        </div>

        <div className="mt-auto flex items-end justify-between border-t border-black/[0.055] pt-5">
          <div>
            <span className="block text-[11px] uppercase tracking-[0.12em] text-[#918a98]">Individual PSD</span>
            <strong className="mt-1 block text-2xl font-semibold text-[#A855F7]">${product.price.toFixed(2)}</strong>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6d28d9]">
            View details
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
        </div>
      </motion.article>
    </Link>
  );
};

export default PsdProductCard;
