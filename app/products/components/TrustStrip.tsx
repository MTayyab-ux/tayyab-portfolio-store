'use client';

import { motion } from 'framer-motion';
import { FileType2, Layers3, Maximize2, Palette, PanelsTopLeft, Sparkles } from 'lucide-react';

const benefits = [
  { icon: Layers3, title: 'Fully Editable', detail: 'Flexible PSD layouts' },
  { icon: PanelsTopLeft, title: 'Organized Layers', detail: 'Built for quick edits' },
  { icon: Palette, title: 'Creator Focused', detail: 'Made for real workflows' },
  { icon: Maximize2, title: 'High Resolution', detail: 'Crisp visual output' },
  { icon: FileType2, title: 'PSD Format', detail: 'Photoshop-ready assets' },
  { icon: Sparkles, title: 'More Is Coming', detail: 'New categories planned' },
];

const TrustStrip = () => {
  return (
    <section aria-label="Product benefits" className="relative z-50 -mt-20 px-4 md:-mt-24 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto grid max-w-[1380px] grid-cols-2 gap-x-3 gap-y-5 rounded-[18px] border border-black/[0.065] bg-white/[0.97] px-5 py-5 shadow-[0_25px_55px_-33px_rgba(13,2,25,0.48)] backdrop-blur-xl sm:grid-cols-3 md:px-7 lg:grid-cols-6 lg:gap-2 lg:px-7 lg:py-6"
      >
        {benefits.map((benefit, index) => {
          const Icon = benefit.icon;
          return (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.08 * index, ease: [0.16, 1, 0.3, 1] }}
              className="flex min-w-0 items-start gap-2.5 lg:justify-center"
            >
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-[#A855F7]/10 text-[#9333ea]">
                <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
              </span>
              <span className="min-w-0">
                <strong className="block text-[13px] font-semibold leading-tight text-[#130321]">{benefit.title}</strong>
                <span className="mt-1 block text-[11px] leading-tight text-[#7a7382]">{benefit.detail}</span>
              </span>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default TrustStrip;
