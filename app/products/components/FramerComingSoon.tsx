'use client';

import { motion } from 'framer-motion';
import ComingSoonCard from './ComingSoonCard';

const upcomingProducts = [
  {
    eyebrow: 'Framer Templates',
    title: 'Complete sites, ready to shape.',
    description: 'Conversion-focused Framer templates for portfolios, creator brands, and digital businesses are currently in development.',
    previewImage: '/products/previews/framer-templates.svg',
  },
  {
    eyebrow: 'Framer Components',
    title: 'Flexible pieces for faster builds.',
    description: 'Reusable, motion-aware Framer components designed to add polished interactions and sections without starting over.',
    previewImage: '/products/previews/framer-components.svg',
  },
];

const FramerComingSoon = () => {
  return (
    <section id="framer-coming-soon" className="relative scroll-mt-16 overflow-hidden bg-white px-6 pb-24 pt-20 md:px-12 md:pb-30 md:pt-28 xl:pb-32 xl:pt-32">
      <div className="pointer-events-none absolute left-1/2 top-[-10%] h-80 w-[70%] -translate-x-1/2 rounded-full bg-[#A855F7]/7 blur-[120px]" />
      <div className="relative mx-auto max-w-[1380px]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 max-w-4xl md:mb-16"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#A855F7]">The store is growing</p>
          <h2 className="text-[clamp(3rem,7.4vw,7rem)] font-semibold leading-[0.86] tracking-[-0.05em] text-[#130321]">
            More is
            <span className="text-[#A855F7]"> Coming.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#716979] md:text-lg">
            Framer templates and components are the next product categories. These previews are intentionally non-purchasable for now.
          </p>
        </motion.div>

        <div className="grid gap-7 xl:grid-cols-2 xl:gap-8">
          {upcomingProducts.map((product, index) => (
            <ComingSoonCard key={product.title} {...product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FramerComingSoon;
