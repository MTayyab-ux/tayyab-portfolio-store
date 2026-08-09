'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, LockKeyhole } from 'lucide-react';

type ComingSoonCardProps = {
  eyebrow: string;
  title: string;
  description: string;
  previewImage: string;
  index: number;
};

const ComingSoonCard = ({ eyebrow, title, description, previewImage, index }: ComingSoonCardProps) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 38, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.8, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      className="group relative grid min-h-[390px] overflow-hidden border border-black/[0.07] bg-white shadow-[0_24px_65px_-45px_rgba(13,2,25,0.58)] sm:grid-cols-[0.86fr_1.14fr]"
    >
      <div className="relative z-20 flex flex-col p-7 md:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#A855F7]">{eyebrow}</span>
          <span className="rounded-full bg-[#A855F7] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-white">
            Coming soon
          </span>
        </div>
        <h3 className="mt-5 text-[clamp(2rem,4vw,3.15rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-[#130321]">{title}</h3>
        <p className="mt-5 text-sm leading-relaxed text-[#716979]">{description}</p>

        <div className="mt-auto pt-8">
          <button
            type="button"
            disabled
            className="inline-flex cursor-not-allowed items-center gap-2 border border-[#A855F7]/25 bg-[#A855F7]/6 px-4 py-2.5 text-sm font-medium text-[#6d28d9]"
          >
            <LockKeyhole className="h-4 w-4" />
            Not available yet
          </button>
          <p className="mt-3 text-[11px] leading-relaxed text-[#99929f]">No pricing or purchasing is active.</p>
        </div>
      </div>

      <div className="relative min-h-[280px] overflow-hidden bg-[radial-gradient(circle_at_50%_45%,rgba(168,85,247,0.16),transparent_65%)] sm:min-h-full">
        <div className="absolute inset-y-[9%] left-[4%] right-[-12%] origin-center rotate-[-3deg] overflow-hidden shadow-[0_30px_60px_-32px_rgba(13,2,25,0.55)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-0 group-hover:scale-[1.025]">
          <img src={previewImage} alt={`${title} preview`} className="h-full w-full object-cover object-left" />
        </div>
        <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center bg-[#130321] text-white shadow-xl">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </div>
    </motion.article>
  );
};

export default ComingSoonCard;
