'use client';

import { motion } from 'framer-motion';
import {
  BadgeCheck,
  Check,
  Clock3,
  Layers3,
  PencilRuler,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import { completeCollectionPrice, psdProducts } from '../data/products';

const comparisonRows = [
  { feature: 'Number of designs', single: '1 PSD', bundle: `${psdProducts.length} PSDs` },
  { feature: 'Fully editable', single: true, bundle: true },
  { feature: 'Organized layers', single: true, bundle: true },
  { feature: 'Reusable layouts', single: true, bundle: true },
  { feature: 'Source PSD included', single: true, bundle: true },
  { feature: 'Every current design', single: false, bundle: true },
  { feature: 'Future additions', single: false, bundle: 'Not included' },
  { feature: 'Price', single: '$4.99', bundle: `$${completeCollectionPrice.toFixed(2)}` },
];

const creatorBenefits = [
  {
    icon: Clock3,
    title: 'Save Creative Time',
    description: 'Start from a considered visual direction instead of rebuilding every layout from scratch.',
  },
  {
    icon: BadgeCheck,
    title: 'Professional Quality',
    description: 'Use polished, image-led compositions designed to give creator content a stronger presence.',
  },
  {
    icon: PencilRuler,
    title: 'Easy to Customize',
    description: 'Edit type, imagery, color, and messaging through flexible Photoshop layers.',
  },
  {
    icon: Target,
    title: 'Built for Attention',
    description: 'Create clearer visual hierarchy for launches, announcements, resources, and campaigns.',
  },
];

const ComparisonValue = ({ value, emphasized = false }: { value: boolean | string; emphasized?: boolean }) => {
  if (typeof value === 'boolean') {
    return value ? (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
      </span>
    ) : (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/[0.055] text-white/30">
        <X className="h-3.5 w-3.5" />
      </span>
    );
  }

  return (
    <span className={emphasized ? 'font-semibold text-[#d8b4fe]' : 'text-white/70'}>
      {value}
    </span>
  );
};

const ComparisonAndBenefits = () => {
  return (
    <section
      id="asset-value"
      data-navbar-theme="dark"
      className="relative scroll-mt-16 overflow-hidden bg-[radial-gradient(91%_104%_at_6.7%_3.4%,#352842_0%,#0D0219_100%)] px-6 py-24 text-white [clip-path:polygon(0_5vw,100%_0,100%_calc(100%-5vw),0_100%)] md:px-12 md:py-32 xl:py-36"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-28 top-[12%] h-96 w-96 rounded-full bg-[#A855F7]/14 blur-[130px]" />
        <div className="absolute bottom-[-20%] right-[-8%] h-[520px] w-[520px] rounded-full border-[100px] border-[#A855F7]/5" />
        <span className="absolute right-[-3%] top-[10%] select-none text-[18vw] font-black uppercase leading-none text-white/[0.018]">PSD</span>
      </div>

      <div className="relative mx-auto grid max-w-[1380px] gap-16 xl:grid-cols-[1.03fr_0.97fr] xl:gap-20">
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#c084fc]">Choose your fit</p>
          <h2 className="text-[clamp(2.45rem,5.2vw,5rem)] font-semibold leading-[0.91] tracking-[-0.045em]">
            Single PSD
            <span className="block text-[#A855F7]">
              vs Complete <span className="block sm:inline">Bundle</span>
            </span>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/55">
            Pick one design for a focused need, or choose the discounted bundle for every PSD currently in the collection.
          </p>

          <div className="mt-8 overflow-x-auto rounded-[5px] border border-white/10 bg-white/[0.035] shadow-[0_30px_70px_-45px_rgba(0,0,0,0.8)] [scrollbar-width:thin] [scrollbar-color:#A855F7_transparent]">
            <div className="min-w-[580px]">
              <div className="grid grid-cols-[1.45fr_0.75fr_0.95fr] border-b border-white/10 bg-white/[0.05] px-5 py-4 text-xs font-semibold uppercase tracking-[0.1em] text-white/45">
                <span>Features</span>
                <span>Single PSD</span>
                <span className="text-[#d8b4fe]">Complete bundle</span>
              </div>
              {comparisonRows.map((row, index) => (
                <div
                  key={row.feature}
                  className={`grid grid-cols-[1.45fr_0.75fr_0.95fr] items-center px-5 py-3 text-sm ${index !== comparisonRows.length - 1 ? 'border-b border-white/[0.065]' : ''}`}
                >
                  <span className="text-white/65">{row.feature}</span>
                  <ComparisonValue value={row.single} />
                  <ComparisonValue value={row.bundle} emphasized />
                </div>
              ))}
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-white/35">
            The Complete Bundle includes the collection available at purchase time. Later releases are separate.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="xl:pt-2"
        >
          <div className="mb-8">
            <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#c084fc]">
              <Sparkles className="h-4 w-4" />
              Built for creators
            </div>
            <h2 className="text-[clamp(2.55rem,5.2vw,5rem)] font-semibold leading-[0.91] tracking-[-0.045em]">
              Why Creators Choose
              <span className="block text-[#A855F7]">These Assets</span>
            </h2>
          </div>

          <div className="grid gap-px overflow-hidden rounded-[5px] border border-white/10 bg-white/10 sm:grid-cols-2">
            {creatorBenefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.article
                  key={benefit.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.65, delay: index * 0.09, ease: [0.16, 1, 0.3, 1] }}
                  className="group bg-[#16071f]/95 p-6 transition-colors duration-400 hover:bg-[#21102c] md:p-7"
                >
                  <span className="flex h-11 w-11 items-center justify-center border border-[#A855F7]/25 bg-[#A855F7]/10 text-[#c084fc] transition-transform duration-400 group-hover:-rotate-6 group-hover:scale-105">
                    <Icon className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight">{benefit.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/48">{benefit.description}</p>
                </motion.article>
              );
            })}
          </div>

          <div className="mt-7 flex items-center gap-3 border-l-2 border-[#A855F7] pl-4 text-sm text-white/48">
            <Layers3 className="h-5 w-5 shrink-0 text-[#c084fc]" />
            Every current asset is designed as an editable, layered Photoshop resource.
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ComparisonAndBenefits;
