'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  FileImage,
  Home,
  Images,
  Layers3,
  LifeBuoy,
  PencilRuler,
  Sparkles,
  TimerReset,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import { completePsdCollection } from '../data/products';
import type { PsdProductWithGallery } from '../types';

type ProductDetailPageProps = {
  product: PsdProductWithGallery;
};

const entrance = {
  initial: { opacity: 0, y: 28, filter: 'blur(7px)' },
  whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
  viewport: { once: true, amount: 0.16 },
  transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
};

const productBenefits = [
  {
    icon: Sparkles,
    title: 'Editorial Visual Direction',
    description: 'Start with a considered composition and a clear visual hierarchy.',
  },
  {
    icon: PencilRuler,
    title: 'Easy to Personalize',
    description: 'Adapt the typography, imagery, colors, and message to your own content.',
  },
  {
    icon: Layers3,
    title: 'Layered Workflow',
    description: 'Work from an organized PSD structure instead of rebuilding the layout.',
  },
  {
    icon: TimerReset,
    title: 'A Faster Starting Point',
    description: 'Move from idea to polished social artwork with less setup time.',
  },
];

const ProductDetailPage = ({ product }: ProductDetailPageProps) => {
  const [activeImage, setActiveImage] = useState(0);
  const gallery = product.galleryImages;
  const isInCurrentCollection = product.includedInCollection;
  const displayedFeatures = isInCurrentCollection
    ? product.includedFeatures
    : ['Preview gallery available', 'Editable source readiness under review', 'Not included in the current paid collection'];

  const showPreviousImage = () => {
    setActiveImage((current) => (current === 0 ? gallery.length - 1 : current - 1));
  };

  const showNextImage = () => {
    setActiveImage((current) => (current === gallery.length - 1 ? 0 : current + 1));
  };

  const specifications = [
    ['File format', product.fileFormat],
    ['Dimensions', product.dimensions],
    ['Resolution', product.resolution],
    ['Color mode', product.colorMode],
    ['Software', product.software],
    ['File size', product.fileSize],
  ];

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#130321] selection:bg-[#A855F7]/20 selection:text-[#130321]">
      <Navbar />

      <main className="pb-0 pt-24 md:pt-28">
        <div className="mx-auto max-w-[1380px] px-5 md:px-8 lg:px-12">
          <motion.nav
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Breadcrumb"
            className="mb-7 flex min-w-0 items-center gap-2 overflow-hidden text-sm text-[#79717f] md:mb-9"
          >
            <Link href="/" aria-label="Home" className="shrink-0 transition-colors hover:text-[#A855F7]">
              <Home className="h-4 w-4" />
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-black/25" />
            <Link href="/products" className="shrink-0 transition-colors hover:text-[#A855F7]">Products</Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-black/25" />
            <span className="truncate font-medium text-[#A855F7]">{product.title}</span>
          </motion.nav>

          <section className="grid items-start gap-9 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 xl:gap-14">
            <motion.div
              initial={{ opacity: 0, x: -32, filter: 'blur(8px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="min-w-0 lg:sticky lg:top-24"
            >
              <div
                className="relative mx-auto aspect-[4/5] max-h-[790px] overflow-hidden bg-[#130321] shadow-[0_32px_75px_-45px_rgba(13,2,25,0.65)]"
                aria-live="polite"
              >
                <Image
                  key={gallery[activeImage]}
                  src={gallery[activeImage]}
                  alt={`${product.title} preview ${activeImage + 1}`}
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 52vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />

                {gallery.length > 1 && (
                  <span className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-[#130321]/75 px-3 py-1.5 text-xs font-medium tabular-nums text-white backdrop-blur-md">
                    {activeImage + 1} / {gallery.length}
                  </span>
                )}

                {gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPreviousImage}
                      aria-label="Previous preview"
                      className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center bg-white text-[#130321] shadow-xl transition-transform hover:-translate-x-0.5"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={showNextImage}
                      aria-label="Next preview"
                      className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center bg-white text-[#130321] shadow-xl transition-transform hover:translate-x-0.5"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div
                aria-label={`${product.title} preview gallery`}
                className="mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain pb-3 [scrollbar-width:thin] [scrollbar-color:#A855F7_transparent]"
              >
                {gallery.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    aria-label={`Show preview ${index + 1}`}
                    aria-current={activeImage === index}
                    className={`relative aspect-[4/5] w-20 shrink-0 snap-start overflow-hidden border-2 bg-[#130321] transition-colors md:w-24 ${
                      activeImage === index ? 'border-[#A855F7]' : 'border-transparent hover:border-[#A855F7]/35'
                    }`}
                  >
                    <Image src={image} alt="" fill sizes="96px" loading="lazy" className="object-cover" />
                  </button>
                ))}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#8c8592]">
                Preview artwork is shown for presentation. Technical PSD specifications will be finalized before purchasing is enabled.
              </p>
            </motion.div>

            <motion.aside
              initial={{ opacity: 0, x: 32, filter: 'blur(8px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="border border-black/[0.07] bg-white p-6 shadow-[0_30px_70px_-48px_rgba(13,2,25,0.55)] sm:p-8 xl:p-10"
            >
              <div className="inline-flex items-center gap-2 bg-[#A855F7]/9 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7e22ce]">
                <FileImage className="h-3.5 w-3.5" />
                {product.category} PSD
              </div>

              <h1 className="mt-5 text-[clamp(2.75rem,5.5vw,5.7rem)] font-semibold leading-[0.88] tracking-[-0.05em] text-[#130321]">
                {product.title}
              </h1>
              <p className="mt-6 text-base leading-relaxed text-[#655e6c] md:text-lg">{product.fullDescription}</p>

              <div className="mt-7 flex flex-wrap gap-2">
                <span className="inline-flex min-h-10 items-center gap-2 border border-black/[0.07] px-3 text-sm text-[#4f4856]">
                  <FileImage className="h-4 w-4 text-[#A855F7]" />
                  {product.fileFormat} file
                </span>
                {isInCurrentCollection && product.isEditable && (
                  <span className="inline-flex min-h-10 items-center gap-2 border border-black/[0.07] px-3 text-sm text-[#4f4856]">
                    <PencilRuler className="h-4 w-4 text-[#A855F7]" />
                    Editable
                  </span>
                )}
                {isInCurrentCollection && product.isLayered && (
                  <span className="inline-flex min-h-10 items-center gap-2 border border-black/[0.07] px-3 text-sm text-[#4f4856]">
                    <Layers3 className="h-4 w-4 text-[#A855F7]" />
                    Layered
                  </span>
                )}
              </div>

              {isInCurrentCollection ? (
                <>
                  <div className="mt-8 border-y border-black/[0.065] py-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A855F7]">Included in the current collection</p>
                    <p className="mt-2 text-base leading-relaxed text-[#655e6c]">
                      This design is available as part of the Complete PSD Collection, not as an individual purchase.
                    </p>
                  </div>
                  <Link
                    href={`/checkout?bundle=${encodeURIComponent(completePsdCollection.slug)}`}
                    className="group mt-7 inline-flex min-h-14 w-full items-center justify-center gap-3 bg-[#A855F7] px-6 py-4 text-base font-medium text-white shadow-[0_18px_42px_-20px_rgba(168,85,247,0.85)] transition-transform hover:-translate-y-0.5"
                  >
                    Get Complete Collection
                    <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                  <p className="mt-3 text-center text-xs leading-relaxed text-[#8d8693]">
                    Opens the bundle checkout prototype. No payment will be processed.
                  </p>
                </>
              ) : (
                <div className="mt-8 border-y border-black/[0.065] py-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A855F7]">Source review in progress</p>
                  <p className="mt-2 text-base leading-relaxed text-[#655e6c]">
                    This preview remains available, but its complete editable carousel source is still being reviewed and is not included in the current paid collection.
                  </p>
                </div>
              )}

              <div className="mt-8">
                <h2 className="text-xl font-semibold tracking-tight">Product specifications</h2>
                <dl className="mt-4 divide-y divide-black/[0.055] border-t border-black/[0.055]">
                  {specifications.map(([label, value]) => (
                    <div key={label} className="grid grid-cols-[0.8fr_1.2fr] gap-4 py-3.5 text-sm">
                      <dt className="text-[#7d7683]">{label}</dt>
                      <dd className="text-right font-medium text-[#2c2135]">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </motion.aside>
          </section>

          <section className="grid gap-6 py-20 md:py-28 lg:grid-cols-2 lg:gap-8">
            <motion.article {...entrance} className="relative overflow-hidden border border-black/[0.07] bg-white p-7 shadow-[0_24px_60px_-45px_rgba(13,2,25,0.5)] md:p-9">
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#A855F7]/10 blur-[65px]" />
              <div className="relative">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center bg-[#A855F7]/10 text-[#A855F7]">
                    <Images className="h-5 w-5" />
                  </span>
                  <h2 className="text-3xl font-semibold tracking-[-0.03em] md:text-4xl">{isInCurrentCollection ? 'What\'s Included' : 'Current Status'}</h2>
                </div>
                <ul className="mt-8 space-y-4">
                  {displayedFeatures.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-base text-[#5f5866]">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#A855F7] text-white">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>

            <motion.article
              {...entrance}
              data-navbar-theme="dark"
              transition={{ ...entrance.transition, delay: 0.1 }}
              className="border border-black/[0.07] bg-[#130321] p-7 text-white shadow-[0_28px_70px_-45px_rgba(13,2,25,0.8)] md:p-9"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center bg-[#A855F7]/15 text-[#d8b4fe]">
                  <Sparkles className="h-5 w-5" />
                </span>
                <h2 className="text-3xl font-semibold tracking-[-0.03em] md:text-4xl">Built for Creators</h2>
              </div>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                {productBenefits.map((benefit) => {
                  const Icon = benefit.icon;
                  return (
                    <div key={benefit.title} className="border-t border-white/10 pt-5">
                      <Icon className="h-5 w-5 text-[#c084fc]" strokeWidth={1.7} />
                      <h3 className="mt-4 text-lg font-semibold">{benefit.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/50">{benefit.description}</p>
                    </div>
                  );
                })}
              </div>
            </motion.article>
          </section>
        </div>

        <section data-navbar-theme="dark" className="relative overflow-hidden bg-[radial-gradient(85%_180%_at_80%_50%,#4a2365_0%,#1a0828_46%,#0D0219_100%)] px-5 py-16 text-white md:px-12 md:py-20">
          <div className="pointer-events-none absolute -right-28 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full border-[60px] border-[#A855F7]/12" />
          <motion.div {...entrance} className="relative mx-auto flex max-w-[1280px] flex-col justify-between gap-9 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#c084fc]">
                <LifeBuoy className="h-4 w-4" />
                Need product help?
              </div>
              <h2 className="text-[clamp(2.5rem,5.5vw,5rem)] font-semibold leading-[0.9] tracking-[-0.045em]">
                Questions before the store opens?
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/55">
                Use the existing portfolio contact area to ask about this PSD or the current collection.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link
                href="/#contact"
                className="inline-flex min-h-13 items-center justify-center gap-3 bg-[#A855F7] px-6 py-3.5 font-medium text-white shadow-[0_16px_38px_-20px_rgba(168,85,247,0.9)]"
              >
                Contact
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/products#psd-products"
                className="inline-flex min-h-13 items-center justify-center gap-3 bg-white px-6 py-3.5 font-medium text-[#130321]"
              >
                <ArrowLeft className="h-5 w-5" />
                Back to Products
              </Link>
            </div>
          </motion.div>
        </section>
      </main>
    </div>
  );
};

export default ProductDetailPage;
