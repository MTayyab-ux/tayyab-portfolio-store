'use client';

import { motion } from 'framer-motion';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { completePsdCollection } from '../data/products';

const StoreFinalCta = () => {
  return (
    <section className="relative z-30 bg-white px-4 pb-0 md:px-8">
      <motion.div
        data-navbar-theme="dark"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-8 overflow-hidden bg-[radial-gradient(85%_180%_at_80%_50%,#4a2365_0%,#1a0828_46%,#0D0219_100%)] px-6 py-8 text-white shadow-[0_28px_70px_-45px_rgba(13,2,25,0.8)] md:flex-row md:items-center md:px-9 md:py-9 lg:px-11"
      >
        <div className="pointer-events-none absolute -right-16 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full border-[46px] border-[#A855F7]/15" />
        <div className="relative flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/15 bg-white/[0.075] text-[#d8b4fe]">
            <ShoppingBag className="h-5 w-5" strokeWidth={1.7} />
          </span>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Ready to build better carousel content?</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/55 md:text-base">
              Explore all {completePsdCollection.productCount} PSD designs, then get the current collection in one focused bundle.
            </p>
          </div>
        </div>

        <div className="relative flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <motion.a
            href="#psd-products"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="group inline-flex min-h-12 items-center justify-center gap-3 bg-[#A855F7] px-6 py-3 text-sm font-medium text-white shadow-[0_14px_32px_-18px_rgba(168,85,247,0.9)] md:text-base"
          >
            Explore Collection
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </motion.a>
          <motion.a
            href={`/checkout?bundle=complete-psd-collection`}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="group inline-flex min-h-12 items-center justify-center gap-3 bg-white px-6 py-3 text-sm font-medium text-[#130321] md:text-base"
          >
            Get Complete Collection
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
};

export default StoreFinalCta;
