'use client';

import { motion, type Variants } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const previewCards = [
  {
    src: '/products/previews/Built-Brand-with-GPT.jpg',
    alt: 'Editorial AI social post PSD preview',
    className: 'left-[1%] top-[22%] w-[34%] -rotate-[9deg] z-10 lg:w-[40%] xl:left-[3%] xl:w-[32%]',
    delay: 0.15,
  },
  {
    src: '/products/previews/Textures-by-baki-hanma.jpg',
    alt: 'Kinetic typography social post PSD preview',
    className: 'left-[24%] top-[5%] w-[37%] rotate-[5deg] z-30 lg:w-[43%] xl:left-[25%] xl:w-[35%]',
    delay: 0.25,
  },
  {
    src: '/products/previews/Brain-behind-good-design.jpg',
    alt: 'Analog future social post PSD preview',
    className: 'right-[16%] top-[17%] w-[34%] rotate-[8deg] z-20 lg:w-[40%] xl:right-[17%] xl:w-[32%]',
    delay: 0.35,
  },
  {
    src: '/products/previews/How-to-make-carousel-yellow-light-post.jpg',
    alt: 'Type foundry social post PSD preview',
    className: 'right-[-5%] top-[30%] w-[33%] rotate-[6deg] z-10 lg:w-[39%] xl:right-[-4%] xl:w-[31%]',
    delay: 0.45,
  },
];

const headingContainer: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.045, delayChildren: 0.15 },
  },
};

const headingCharacter: Variants = {
  hidden: { opacity: 0, y: 22, filter: 'blur(10px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
  },
};

const AnimatedLine = ({ children, accent = false }: { children: string; accent?: boolean }) => (
  <span className={`block whitespace-nowrap ${accent ? 'text-[#A855F7]' : 'text-[#130321]'}`}>
    {children.split('').map((character, index) => (
      <motion.span
        key={`${character}-${index}`}
        variants={headingCharacter}
        className="inline-block"
        style={{ whiteSpace: character === ' ' ? 'pre' : 'normal' }}
      >
        {character}
      </motion.span>
    ))}
  </span>
);

const ProductsHero = () => {
  return (
    <section className="relative isolate min-h-[760px] overflow-hidden bg-[#fefefe] pb-36 pt-32 md:min-h-[810px] md:pb-44 md:pt-36 lg:min-h-[720px] lg:pb-36 lg:pt-28 xl:min-h-[750px] xl:pb-40">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_17%_22%,rgba(168,85,247,0.10),transparent_28%),radial-gradient(circle_at_82%_18%,rgba(53,40,66,0.08),transparent_28%)]" />
      <div className="absolute left-[-8%] top-24 -z-10 h-64 w-64 rounded-full bg-[#A855F7]/10 blur-[100px]" />
      <div className="absolute right-[18%] top-16 -z-10 h-72 w-72 rounded-full bg-[#6133ed]/10 blur-[110px]" />

      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-6 md:px-12 lg:grid-cols-[0.96fr_1.04fr] lg:gap-2 xl:grid-cols-[0.88fr_1.12fr] xl:gap-4">
        <div className="relative z-40 max-w-[650px] text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="mb-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.19em] text-[#352842] md:text-xs"
          >
            <span className="h-2 w-2 rounded-full bg-[#A855F7] shadow-[0_0_14px_rgba(168,85,247,0.8)]" />
            Premium carousel PSD library
          </motion.div>

          <motion.h1
            variants={headingContainer}
            initial="hidden"
            animate="visible"
            className="text-[clamp(2.05rem,8.6vw,4.7rem)] font-semibold leading-[0.88] tracking-[-0.045em] lg:text-[clamp(3.4rem,5.2vw,4.7rem)] xl:text-[clamp(3.8rem,5.2vw,4.7rem)]"
          >
            <AnimatedLine>Design Assets</AnimatedLine>
            <AnimatedLine accent>Made for Creators.</AnimatedLine>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-7 max-w-[560px] text-base font-normal leading-relaxed text-[#646e82] md:text-lg lg:mx-0"
          >
            Premium editable carousel PSDs for design education, creator content, useful resources, and AI-led ideas. Built to help your next post move faster and look sharper.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.82, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start"
          >
            <motion.a
              href="#psd-products"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group relative inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden px-6 py-3 text-base font-medium text-white shadow-[0_16px_35px_-16px_rgba(109,40,217,0.85)]"
              style={{ background: 'linear-gradient(161deg, #6d28d9 0%, #130321 52%, #6d28d9 100%)' }}
            >
              Explore the Collection
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.a>
            <motion.a
              href="#complete-collection"
              whileHover={{ y: -2, boxShadow: '0 16px 36px -22px rgba(19,3,33,0.6)' }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex min-h-12 items-center justify-center gap-3 border border-black/8 bg-white px-6 py-3 text-base font-medium text-[#130321] shadow-[0_9px_24px_-18px_rgba(19,3,33,0.55)]"
            >
              Get Complete Collection
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-7 flex items-center justify-center gap-3 text-sm text-[#646e82] lg:justify-start"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#A855F7]/10 text-[#A855F7]">
              <Sparkles className="h-4 w-4" />
            </span>
            <span>Editable artwork made for real creative workflows.</span>
          </motion.div>
        </div>

        <div className="relative z-20 mx-auto h-[365px] w-full max-w-[680px] sm:h-[440px] md:h-[500px] lg:h-[500px] lg:max-w-[760px] xl:h-[540px]">
          <div className="absolute left-1/2 top-[48%] h-[72%] w-[74%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A855F7]/14 blur-[70px]" />
          {previewCards.map((card) => (
            <motion.div
              key={card.src}
              initial={{ opacity: 0, y: 110, rotate: 0, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1, delay: card.delay, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -12, scale: 1.035, zIndex: 60 }}
              className={`absolute aspect-[4/5] overflow-hidden rounded-[3px] bg-[#130321] shadow-[0_34px_55px_-24px_rgba(13,2,25,0.58)] will-change-transform ${card.className}`}
            >
              <img src={card.src} alt={card.alt} className="h-full w-full object-cover" draggable={false} />
            </motion.div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 -z-10 h-[22%] w-full bg-[radial-gradient(91%_104%_at_6.7%_3.4%,#352842_0%,#0D0219_100%)] [clip-path:polygon(0_72%,100%_7%,100%_100%,0_100%)]" />
      <div className="absolute bottom-[3%] left-[-5%] -z-10 h-12 w-[112%] rotate-[-3deg] bg-[#A855F7]/9 blur-2xl" />
    </section>
  );
};

export default ProductsHero;
