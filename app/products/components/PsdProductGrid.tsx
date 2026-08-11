'use client';

import { useCallback, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import type { PsdCategoryFilter, PsdProductWithGallery } from '../types';
import ProductPreviewModal from './ProductPreviewModal';
import PsdProductCard from './PsdProductCard';

type PsdProductGridProps = {
  activeCategory: PsdCategoryFilter;
  products: PsdProductWithGallery[];
};

const PsdProductGrid = ({ activeCategory, products }: PsdProductGridProps) => {
  const [selectedProduct, setSelectedProduct] = useState<PsdProductWithGallery | null>(null);
  const [opener, setOpener] = useState<HTMLButtonElement | null>(null);
  const filteredProducts = useMemo(
    () => activeCategory === 'all'
      ? products
      : products.filter((product) => product.category === activeCategory),
    [activeCategory, products],
  );

  const openPreview = useCallback((product: PsdProductWithGallery, trigger: HTMLButtonElement) => {
    setOpener(trigger);
    setSelectedProduct(product);
  }, []);

  const closePreview = useCallback(() => setSelectedProduct(null), []);

  return (
    <>
      <section id="psd-products" className="relative scroll-mt-16 overflow-hidden bg-white px-4 pb-24 pt-8 md:px-8 md:pb-32 md:pt-10">
        <div className="pointer-events-none absolute left-[-10%] top-[10%] h-80 w-80 rounded-full bg-[#A855F7]/7 blur-[120px]" />
        <div className="mx-auto max-w-[1240px]">
        <div className="mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#A855F7]">All designs in one place</p>
            <h2 className="text-[clamp(2.7rem,6.5vw,5.8rem)] font-semibold leading-[0.9] tracking-[-0.045em] text-[#130321]">
              Inside the Carousel
              <span className="block text-[#A855F7]">PSD Collection</span>
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#6f6877] md:text-lg">
              Browse every currently published PSD design, then select any item to inspect its complete preview gallery.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="shrink-0 border-l-2 border-[#A855F7] pl-4"
          >
            <strong className="block text-3xl font-semibold text-[#130321]">{filteredProducts.length}</strong>
            <span className="text-sm text-[#77707f]">{activeCategory === 'all' ? 'published PSD designs' : activeCategory}</span>
          </motion.div>
        </div>

        <div id="psd-product-grid" aria-live="polite" className="grid gap-0 overflow-hidden rounded-[8px] bg-[#130321]">
          {filteredProducts.map((product, index) => (
            <PsdProductCard key={product.slug} product={product} index={index} onPreview={openPreview} />
          ))}
        </div>

        <style jsx>{`
          #psd-product-grid {
            grid-template-columns: repeat(1, minmax(0, 1fr));
          }

          @media (min-width: 640px) {
            #psd-product-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
            }
          }

          @media (min-width: 1024px) {
            #psd-product-grid {
              grid-template-columns: repeat(3, minmax(0, 1fr));
            }
          }

          @media (min-width: 1180px) {
            #psd-product-grid {
              grid-template-columns: repeat(4, minmax(0, 1fr));
            }
          }
        `}</style>

        </div>
      </section>

      <ProductPreviewModal
        product={selectedProduct}
        onClose={closePreview}
        returnFocusTo={opener}
      />
    </>
  );
};

export default PsdProductGrid;
