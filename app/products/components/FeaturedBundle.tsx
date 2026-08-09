'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Check, Layers3, Sparkles } from 'lucide-react';
import {
  completePsdCollection,
  completeCollectionPrice,
  completeCollectionValue,
  psdProducts,
} from '../data/products';

const collagePositions = [
  'left-[2%] top-[17%] w-[25%] -rotate-[7deg] z-10',
  'left-[20%] top-[3%] w-[27%] rotate-[3deg] z-30',
  'left-[41%] top-[12%] w-[25%] -rotate-[2deg] z-20',
  'right-[8%] top-[5%] w-[25%] rotate-[6deg] z-10',
  'left-[16%] bottom-[-7%] w-[23%] rotate-[4deg] z-40',
  'right-[23%] bottom-[-10%] w-[24%] -rotate-[5deg] z-40',
];

const savingsPercentage = Math.round(
  ((completeCollectionValue - completeCollectionPrice) / completeCollectionValue) * 100,
);

const FeaturedBundle = () => {
  return (
    <section id="complete-collection" className="relative scroll-mt-16 bg-white px-4 pb-12 md:px-8 md:pb-20">
      <motion.div
        initial={{ opacity: 0, y: 45 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        data-navbar-theme="dark"
        className="relative mx-auto grid max-w-[1380px] overflow-hidden rounded-[10px] bg-[radial-gradient(85%_130%_at_80%_50%,#39204e_0%,#1a0828_48%,#0D0219_100%)] px-6 py-10 text-white shadow-[0_34px_90px_-48px_rgba(13,2,25,0.85)] md:px-10 md:py-12 lg:min-h-[500px] lg:grid-cols-[0.86fr_1.14fr] lg:items-center lg:px-10 lg:py-12 xl:min-h-[510px] xl:grid-cols-[0.82fr_1.18fr] xl:px-12 xl:py-14"
      >
        <div className="pointer-events-none absolute inset-0 opacity-50">
          <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#A855F7]/20 blur-[110px]" />
          <div className="absolute bottom-[-45%] right-[10%] h-[420px] w-[420px] rounded-full border-[80px] border-[#A855F7]/10 blur-[8px]" />
          <div className="absolute inset-y-0 left-[45%] hidden w-px rotate-[18deg] bg-gradient-to-b from-transparent via-white/15 to-transparent lg:block" />
        </div>

        <div className="relative z-50 max-w-[560px] text-center lg:text-left">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.13em] text-emerald-300">
            <Sparkles className="h-3.5 w-3.5" />
            Best value
          </div>

          <h2 className="text-[clamp(2.55rem,5.5vw,5.3rem)] font-semibold leading-[0.88] tracking-[-0.045em]">
            Complete PSD
            <span className="block text-[#A855F7]">Collection</span>
          </h2>

          <p className="mx-auto mt-6 max-w-[520px] text-base leading-relaxed text-white/65 md:text-lg lg:mx-0">
            Get every PSD design currently available in one focused collection. Future releases are not automatically included.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start">
            {[
              `${psdProducts.length} current PSD files`,
              'Editable layouts',
              'Organized layers',
            ].map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5 border border-white/10 bg-white/[0.055] px-3 py-1.5 text-xs text-white/75">
                <Check className="h-3.5 w-3.5 text-[#c084fc]" />
                {item}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-end justify-center gap-x-4 gap-y-1 lg:justify-start">
            <span className="pb-1 text-lg text-white/35 line-through">${completeCollectionValue.toFixed(2)}</span>
            <span className="text-5xl font-semibold tracking-tight">${completeCollectionPrice.toFixed(2)}</span>
            <span className="mb-1.5 rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-300">
              Save {savingsPercentage}%
            </span>
          </div>

          <Link
            href={`/checkout?bundle=${encodeURIComponent(completePsdCollection.slug)}`}
            className="group mt-7 inline-flex min-h-12 items-center justify-center gap-3 bg-[#A855F7] px-7 py-3 text-base font-medium text-white shadow-[0_16px_40px_-18px_rgba(168,85,247,0.9)] transition-transform hover:-translate-y-0.5"
          >
            Get Full Collection
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <p className="mt-3 text-xs text-white/40">Opens the checkout prototype. This bundle covers the current collection only.</p>
        </div>

        <div className="relative z-20 mt-10 h-[360px] sm:h-[440px] lg:mt-0 lg:h-[430px]">
          <div className="absolute left-1/2 top-1/2 h-[75%] w-[76%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A855F7]/20 blur-[80px]" />
          {psdProducts.map((product, index) => (
            <motion.div
              key={product.slug}
              initial={{ opacity: 0, y: 60, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -9, scale: 1.035, zIndex: 60 }}
              className={`absolute aspect-[4/5] overflow-hidden rounded-[3px] bg-[#130321] shadow-[0_28px_48px_-22px_rgba(0,0,0,0.78)] ${collagePositions[index]}`}
            >
              <img src={product.previewImage} alt={`${product.title} preview`} className="h-full w-full object-cover" draggable={false} />
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, scale: 0.75 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.65, type: 'spring', stiffness: 160, damping: 16 }}
            className="absolute bottom-[4%] right-[-1%] z-[70] flex h-24 w-24 flex-col items-center justify-center rounded-full border-4 border-white bg-[#A855F7] text-center shadow-[0_0_0_10px_rgba(168,85,247,0.18),0_20px_40px_rgba(0,0,0,0.4)] md:h-28 md:w-28"
          >
            <Layers3 className="mb-1 h-5 w-5" />
            <strong className="text-2xl leading-none">{psdProducts.length}</strong>
            <span className="mt-1 text-[10px] font-semibold uppercase tracking-wide">PSD files</span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default FeaturedBundle;
