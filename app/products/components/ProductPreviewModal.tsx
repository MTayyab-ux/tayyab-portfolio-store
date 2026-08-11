'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, ChevronLeft, ChevronRight, FileImage, Layers3, PencilRuler, X } from 'lucide-react';
import { completePsdCollection } from '../data/products';
import type { PsdProductWithGallery } from '../types';

type ProductPreviewModalProps = {
  product: PsdProductWithGallery | null;
  onClose: () => void;
  returnFocusTo: HTMLButtonElement | null;
};

type ProductPreviewDialogProps = {
  product: PsdProductWithGallery;
  onClose: () => void;
  returnFocusTo: HTMLButtonElement | null;
};

const focusableSelector = [
  'a[href]',
  'button:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

const ProductPreviewDialog = ({ product, onClose, returnFocusTo }: ProductPreviewDialogProps) => {
  const [activeImage, setActiveImage] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const thumbnailRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const titleId = useId();
  const prefersReducedMotion = useReducedMotion();
  const gallery = product.galleryImages;
  const galleryLength = gallery.length;

  const showPreviousImage = useCallback(() => {
    setActiveImage((current) => (current === 0 ? galleryLength - 1 : current - 1));
  }, [galleryLength]);

  const showNextImage = useCallback(() => {
    setActiveImage((current) => (current === galleryLength - 1 ? 0 : current + 1));
  }, [galleryLength]);

  useEffect(() => {
    thumbnailRefs.current[activeImage]?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'nearest',
      inline: 'center',
    });
  }, [activeImage, prefersReducedMotion]);

  useEffect(() => {
    const body = document.body;
    const scrollY = window.scrollY;
    const originalStyles = {
      overflow: body.style.overflow,
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
      paddingRight: body.style.paddingRight,
    };
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    body.style.overflow = 'hidden';
    body.style.position = 'fixed';
    body.style.top = `-${scrollY}px`;
    body.style.width = '100%';
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`;

    const focusCloseButton = window.requestAnimationFrame(() => closeButtonRef.current?.focus());

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (galleryLength > 1 && event.key === 'ArrowLeft') {
        event.preventDefault();
        showPreviousImage();
        return;
      }

      if (galleryLength > 1 && event.key === 'ArrowRight') {
        event.preventDefault();
        showNextImage();
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) return;

      const focusableElements = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(focusableSelector),
      ).filter((element) => !element.hasAttribute('disabled') && element.offsetParent !== null);

      if (focusableElements.length === 0) {
        event.preventDefault();
        dialogRef.current.focus();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusCloseButton);
      document.removeEventListener('keydown', handleKeyDown);
      body.style.overflow = originalStyles.overflow;
      body.style.position = originalStyles.position;
      body.style.top = originalStyles.top;
      body.style.width = originalStyles.width;
      body.style.paddingRight = originalStyles.paddingRight;
      window.scrollTo({ top: scrollY, left: 0, behavior: 'auto' });
      returnFocusTo?.focus({ preventScroll: true });
    };
  }, [galleryLength, onClose, returnFocusTo, showNextImage, showPreviousImage]);

  const slideLabel = `${galleryLength} Editable PSD ${galleryLength === 1 ? 'Slide' : 'Slides'}`;

  return (
    <motion.div
      data-product-preview-backdrop
      className="fixed inset-0 z-[3000] flex items-center justify-center overflow-hidden bg-[#0d0712]/78 p-2 backdrop-blur-[3px] sm:p-4 md:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.99 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.34, ease: [0.16, 1, 0.3, 1] }}
        onClick={(event) => event.stopPropagation()}
        className="relative max-h-[calc(100dvh-1rem)] w-full max-w-[1320px] overflow-y-auto rounded-[14px] border border-white/70 bg-[#fbfafc] shadow-[0_40px_120px_-35px_rgba(0,0,0,0.62)] sm:max-h-[calc(100dvh-2rem)] sm:rounded-[18px] md:max-h-[calc(100dvh-3rem)] lg:h-[min(860px,calc(100dvh-3rem))] lg:overflow-hidden"
      >
        <h2 id={titleId} className="sr-only">{product.title} product preview</h2>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close product preview"
          className="absolute right-3 top-3 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-black/8 bg-white/95 text-[#43384a] shadow-[0_10px_28px_-18px_rgba(13,2,25,0.6)] transition-colors hover:bg-[#f2e9fb] hover:text-[#7e22ce] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] focus-visible:ring-offset-2 sm:right-5 sm:top-5"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid min-h-full lg:h-full lg:grid-cols-[minmax(0,1.95fr)_minmax(310px,1fr)]">
          <section className="flex min-w-0 flex-col p-4 pt-16 sm:p-6 sm:pt-16 md:p-7 md:pt-16 lg:min-h-0 lg:p-7">
            <div className="mb-5 pr-12 lg:hidden">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A855F7]">PSD Collection</p>
              <h2 className="mt-2 text-[clamp(2rem,8vw,3.2rem)] font-semibold leading-[0.94] tracking-[-0.04em] text-[#130321]">
                {product.title}
              </h2>
              <p className="mt-3 text-sm font-medium text-[#625a69]">{slideLabel}</p>
            </div>

            <div className="relative flex h-[min(56dvh,540px)] min-h-[330px] w-full items-center justify-center overflow-hidden rounded-[9px] bg-[#ebe8ee] ring-1 ring-black/[0.055] sm:h-[580px] lg:min-h-0 lg:flex-1">
              <Image
                key={gallery[activeImage]}
                src={gallery[activeImage]}
                alt={`${product.title} preview slide ${activeImage + 1} of ${galleryLength}`}
                fill
                sizes="(max-width: 1023px) calc(100vw - 48px), 60vw"
                className="object-contain"
              />

              {galleryLength > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPreviousImage}
                    aria-label={`Show previous slide for ${product.title}`}
                    className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-black/8 bg-white/95 text-[#130321] shadow-[0_12px_30px_-18px_rgba(13,2,25,0.6)] transition-colors hover:bg-[#A855F7] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] focus-visible:ring-offset-2 sm:left-4 sm:h-12 sm:w-12"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNextImage}
                    aria-label={`Show next slide for ${product.title}`}
                    className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-black/8 bg-white/95 text-[#130321] shadow-[0_12px_30px_-18px_rgba(13,2,25,0.6)] transition-colors hover:bg-[#A855F7] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] focus-visible:ring-offset-2 sm:right-4 sm:h-12 sm:w-12"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div
              aria-label={`${product.title} slide thumbnails`}
              className="mt-3 flex min-w-0 snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain pb-2 [scrollbar-color:#A855F7_transparent] [scrollbar-width:thin] sm:mt-4 sm:gap-3"
            >
              {gallery.map((image, index) => (
                <button
                  ref={(element) => { thumbnailRefs.current[index] = element; }}
                  key={`${image}-${index}`}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`Show slide ${index + 1} of ${galleryLength}`}
                  aria-pressed={activeImage === index}
                  className={`relative aspect-[4/5] w-[58px] shrink-0 snap-start overflow-hidden rounded-[5px] border-2 bg-[#e7e2ea] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] focus-visible:ring-offset-2 sm:w-[72px] ${
                    activeImage === index ? 'border-[#A855F7]' : 'border-transparent hover:border-[#A855F7]/40'
                  }`}
                >
                  <Image src={image} alt="" fill sizes="72px" loading="lazy" className="object-contain" />
                </button>
              ))}
            </div>

            <div className="mt-1 flex items-center justify-center text-xs font-medium tabular-nums text-[#716978]" aria-live="polite">
              {activeImage + 1} / {galleryLength}
            </div>
          </section>

          <aside className="flex flex-col border-t border-black/[0.07] bg-white p-5 sm:p-7 lg:min-h-0 lg:overflow-y-auto lg:border-l lg:border-t-0 lg:p-8 xl:p-10">
            <div className="hidden pr-10 lg:block">
              <p className="inline-flex rounded-full bg-[#A855F7]/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7e22ce]">
                PSD Collection
              </p>
              <h2 className="mt-5 text-[clamp(2.35rem,3.35vw,4rem)] font-semibold leading-[0.92] tracking-[-0.045em] text-[#130321]">
                {product.title}
              </h2>
            </div>

            <div className="flex items-center gap-3 lg:mt-7">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[9px] bg-[#A855F7]/10 text-[#A855F7]">
                <Layers3 className="h-5 w-5" strokeWidth={1.8} />
              </span>
              <div>
                <strong className="block text-sm font-semibold text-[#2c2135]">{slideLabel}</strong>
                <span className="mt-0.5 block text-xs text-[#827a88]">Fully layered and organized</span>
              </div>
            </div>

            <div className="my-6 h-px bg-black/[0.065]" />

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#A855F7]">What&apos;s Included</p>
              <ul className="mt-5 grid gap-5">
                <li className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-[#A855F7]/9 text-[#A855F7]">
                    <FileImage className="h-4 w-4" />
                  </span>
                  <span>
                    <strong className="block text-sm font-semibold text-[#2c2135]">{galleryLength} Unique {galleryLength === 1 ? 'Slide' : 'Slides'}</strong>
                    <span className="mt-1 block text-xs leading-relaxed text-[#827a88]">Complete carousel included</span>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-[#A855F7]/9 text-[#A855F7]">
                    <PencilRuler className="h-4 w-4" />
                  </span>
                  <span>
                    <strong className="block text-sm font-semibold text-[#2c2135]">Fully Editable</strong>
                    <span className="mt-1 block text-xs leading-relaxed text-[#827a88]">Customize text, colors and images</span>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-[#A855F7]/9 text-[#A855F7]">
                    <Check className="h-4 w-4" />
                  </span>
                  <span>
                    <strong className="block text-sm font-semibold text-[#2c2135]">Organized PSD Files</strong>
                    <span className="mt-1 block text-xs leading-relaxed text-[#827a88]">Clean, editable layer structure</span>
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-7 lg:mt-auto lg:pt-7">
              <Link
                href={`/checkout?bundle=${encodeURIComponent(completePsdCollection.slug)}`}
                className="group inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-[6px] bg-[#A855F7] px-6 py-4 text-base font-medium text-white shadow-[0_18px_42px_-20px_rgba(168,85,247,0.82)] transition-colors hover:bg-[#9333ea] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] focus-visible:ring-offset-2"
              >
                Get Complete Collection
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <p className="mt-3 text-center text-[11px] leading-relaxed text-[#8d8693]">
                Checkout preview only · No payment will be processed
              </p>
            </div>
          </aside>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ProductPreviewModal = ({ product, onClose, returnFocusTo }: ProductPreviewModalProps) => (
  <AnimatePresence>
    {product ? (
      <ProductPreviewDialog
        key={product.slug}
        product={product}
        onClose={onClose}
        returnFocusTo={returnFocusTo}
      />
    ) : null}
  </AnimatePresence>
);

export default ProductPreviewModal;
