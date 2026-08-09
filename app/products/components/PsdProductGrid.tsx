'use client';

import { motion } from 'framer-motion';
import { psdProducts } from '../data/products';
import PsdProductCard from './PsdProductCard';

const PsdProductGrid = () => {
  return (
    <section id="psd-products" className="relative scroll-mt-16 overflow-hidden bg-white px-6 pb-24 pt-10 md:px-12 md:pb-32 md:pt-12">
      <div className="pointer-events-none absolute left-[-10%] top-[10%] h-80 w-80 rounded-full bg-[#A855F7]/7 blur-[120px]" />
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#A855F7]">Current PSD collection</p>
            <h2 className="text-[clamp(2.7rem,6.5vw,5.8rem)] font-semibold leading-[0.9] tracking-[-0.045em] text-[#130321]">
              Individual PSD
              <span className="block text-[#A855F7]">Designs</span>
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#6f6877] md:text-lg">
              Choose a single editable design for your next post, campaign, or brand moment. Every item below is part of the current complete collection.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="shrink-0 border-l-2 border-[#A855F7] pl-4"
          >
            <strong className="block text-3xl font-semibold text-[#130321]">{psdProducts.length}</strong>
            <span className="text-sm text-[#77707f]">editable PSD designs</span>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {psdProducts.map((product, index) => (
            <PsdProductCard key={product.slug} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PsdProductGrid;
