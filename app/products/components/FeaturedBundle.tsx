'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Check, Download, Layers3, Sparkles, Store } from 'lucide-react';
import { completePsdCollection, getProductBySlug, psdProducts } from '../data/products';

const artworkLayout = [
  {
    slug: 'creative-textures-poster',
    position: 'left-[31%] top-[2%] z-50 w-[38%] rotate-[1deg] md:left-[34%] md:w-[32%] lg:left-[34%] lg:top-[2%] lg:w-[34%] lg:rotate-[2deg]',
  },
  {
    slug: 'nature-color-palettes',
    position: 'left-[5%] top-[12%] z-30 w-[34%] -rotate-[6deg] md:left-[9%] md:w-[29%] lg:left-[3%] lg:top-[11%] lg:w-[31%] lg:-rotate-[5deg]',
  },
  {
    slug: 'chatgpt-brand-concept',
    position: 'right-[1%] bottom-[2%] z-10 w-[25%] rotate-[6deg] md:right-[4%] md:w-[23%] lg:right-[2%] lg:top-[13%] lg:bottom-auto lg:z-30 lg:w-[29%] lg:rotate-[5deg]',
  },
  {
    slug: 'principles-of-graphic-design-part-2',
    position: 'right-[5%] top-[14%] z-40 w-[34%] rotate-[5deg] md:right-[10%] md:w-[29%] lg:left-[36%] lg:right-auto lg:top-auto lg:bottom-[1%] lg:z-[60] lg:w-[29%] lg:-rotate-[1deg]',
  },
  {
    slug: 'algorithm-social-media-poster',
    position: 'left-[1%] bottom-[2%] z-10 w-[25%] -rotate-[6deg] md:left-[5%] md:w-[23%] lg:left-[10%] lg:bottom-[2%] lg:z-40 lg:w-[24%] lg:-rotate-[6deg]',
  },
  {
    slug: 'ai-tools-for-creators',
    position: 'left-[38%] bottom-[-3%] z-20 w-[25%] rotate-[1deg] md:left-[39%] md:w-[23%] lg:left-auto lg:right-[8%] lg:bottom-[1%] lg:z-40 lg:w-[24%] lg:rotate-[5deg]',
  },
] as const;

const bundleArtwork = artworkLayout.flatMap(({ slug, position }) => {
  const product = getProductBySlug(slug);
  return product ? [{ product, position }] : [];
});

const bundleFeatures = [
  { label: 'PSD Files Included', icon: Download },
  { label: 'Organized Layers', icon: Layers3 },
  { label: 'Commercial Use', icon: Check },
];

const FeaturedBundle = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="complete-collection" className="relative scroll-mt-16 bg-white px-4 pb-12 md:px-8 md:pb-20">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.85, ease: [0.16, 1, 0.3, 1] }}
        data-navbar-theme="dark"
        className="relative mx-auto grid max-w-[1380px] overflow-hidden rounded-[24px] border border-white/[0.07] bg-[radial-gradient(90%_140%_at_82%_50%,#32154b_0%,#190826_48%,#0b0215_100%)] px-5 py-8 text-white shadow-[0_34px_90px_-48px_rgba(13,2,25,0.88)] sm:px-7 sm:py-10 lg:min-h-[570px] lg:grid-cols-[minmax(0,0.4fr)_minmax(0,0.6fr)] lg:grid-rows-[auto_1fr] lg:gap-x-8 lg:px-10 lg:py-11 xl:min-h-[580px] xl:grid-cols-[minmax(0,0.39fr)_minmax(0,0.61fr)] xl:px-12 xl:py-12"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute -left-24 top-4 h-80 w-80 rounded-full bg-[#A855F7]/18 blur-[120px]" />
          <div className="absolute -right-28 bottom-[-36%] h-[520px] w-[520px] rounded-full border-[88px] border-[#A855F7]/8" />
          <div className="absolute inset-y-0 left-[41%] hidden w-px rotate-[12deg] bg-gradient-to-b from-transparent via-white/10 to-transparent lg:block" />
          <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_0%,transparent_52%,rgba(168,85,247,0.045)_100%)]" />
        </div>

        <div className="relative z-50 text-center lg:col-start-1 lg:row-start-1 lg:text-left">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-400/[0.09] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-300 sm:text-[11px]">
            <Sparkles className="h-3.5 w-3.5" />
            Best Value Bundle
          </div>

          <h2 className="text-[clamp(2.7rem,13vw,4.8rem)] font-semibold leading-[0.86] tracking-[-0.052em] lg:text-[clamp(3.6rem,5.1vw,5.2rem)]">
            <span className="block">Complete</span>
            <span className="block text-[#A855F7]">PSD Design</span>
            <span className="block">Collection</span>
          </h2>

          <p className="mt-6 text-lg font-medium tracking-[-0.01em] text-white/82 sm:text-xl">
            Everything in one place. Ready when you are.
          </p>
          <p className="mx-auto mt-4 max-w-[540px] text-sm leading-relaxed text-white/55 sm:text-base lg:mx-0 lg:max-w-[500px]">
            Get the full PSD collection in one bundle — editable files, organized layers, and the designs currently available in the store.
          </p>
        </div>

        <div
          aria-hidden="true"
          className="relative z-20 mt-7 h-[330px] min-w-0 sm:h-[380px] md:mt-8 md:h-[430px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:h-full lg:min-h-[480px]"
        >
          <div className="absolute left-1/2 top-1/2 h-[72%] w-[74%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A855F7]/18 blur-[82px]" />

          {bundleArtwork.map(({ product, position }, index) => (
            <motion.div
              key={product.slug}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.65, delay: prefersReducedMotion ? 0 : index * 0.055, ease: [0.16, 1, 0.3, 1] }}
              className={`absolute aspect-[4/5] overflow-hidden rounded-[5px] bg-[#130321] shadow-[0_26px_46px_-18px_rgba(0,0,0,0.78)] ring-1 ring-white/10 ${position}`}
            >
              <img
                src={product.previewImage}
                alt=""
                className="h-full w-full object-cover"
                draggable={false}
                loading={index < 3 ? 'eager' : 'lazy'}
              />
            </motion.div>
          ))}

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.55, delay: prefersReducedMotion ? 0 : 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-[3%] right-[2%] z-[80] flex h-[78px] w-[78px] flex-col items-center justify-center rounded-full border-2 border-[#c084fc] bg-[#27103a]/95 text-center shadow-[0_0_0_7px_rgba(168,85,247,0.12),0_18px_36px_rgba(0,0,0,0.5)] sm:h-24 sm:w-24 lg:bottom-[4%] lg:right-[1%] lg:h-28 lg:w-28"
          >
            <Layers3 className="mb-1 h-4 w-4 text-[#d8b4fe] sm:h-5 sm:w-5" />
            <strong className="text-xl font-semibold leading-none sm:text-2xl">{psdProducts.length}</strong>
            <span className="mt-1 text-[8px] font-semibold uppercase tracking-[0.1em] text-white/75 sm:text-[9px]">PSD Designs</span>
          </motion.div>
        </div>

        <div className="relative z-50 lg:col-start-1 lg:row-start-2 lg:mt-7">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-3">
            {bundleFeatures.map(({ label, icon: Icon }) => (
              <div key={label} className="flex min-h-14 items-center justify-center gap-2.5 rounded-[8px] border border-white/10 bg-white/[0.045] px-3 py-3 text-center text-xs leading-tight text-white/72 lg:justify-start lg:text-left">
                <Icon className="h-4 w-4 shrink-0 text-[#c084fc]" strokeWidth={1.8} />
                <span>{label}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-[10px] border border-white/10 bg-black/10 p-4 sm:p-5">
            <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#c084fc]">
              <Store className="h-3.5 w-3.5" />
              Complete Collection
            </div>
            <Link
              href={`/checkout?bundle=${encodeURIComponent(completePsdCollection.slug)}`}
              className="group mt-4 inline-flex min-h-13 w-full items-center justify-center gap-3 rounded-[6px] bg-[#A855F7] px-6 py-3.5 text-sm font-medium text-white shadow-[0_16px_40px_-18px_rgba(168,85,247,0.9)] transition-colors hover:bg-[#9333ea] sm:text-base"
            >
              Get Full Collection
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          <p className="mt-3 text-center text-[11px] leading-relaxed text-white/38 lg:text-left">
            Instant access after purchase. One-time payment.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default FeaturedBundle;
