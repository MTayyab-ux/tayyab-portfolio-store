'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CircleAlert,
  CreditCard,
  FileImage,
  Layers3,
  LockKeyhole,
  Mail,
  PackageOpen,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import type { CheckoutSelection } from '../checkout-selection';

type CheckoutPrototypeProps = {
  selection: CheckoutSelection | null;
};

const PrototypePaymentMethod = () => (
  <section aria-labelledby="payment-heading" className="border border-black/[0.07] bg-white p-6 shadow-[0_24px_58px_-46px_rgba(13,2,25,0.45)] sm:p-8">
    <div className="flex items-start justify-between gap-5">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#A855F7]">Step 02</p>
        <h2 id="payment-heading" className="mt-2 text-2xl font-semibold tracking-[-0.03em] md:text-3xl">Payment method</h2>
      </div>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#A855F7]/9 text-[#A855F7]">
        <CreditCard className="h-5 w-5" />
      </span>
    </div>

    <div className="mt-7 border border-[#A855F7]/25 bg-[#A855F7]/[0.035] p-4">
      <div className="flex items-center gap-3">
        <span className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#A855F7]">
          <span className="h-2 w-2 rounded-full bg-[#A855F7]" />
        </span>
        <div>
          <strong className="block text-sm font-semibold text-[#2c2135]">Card payment placeholder</strong>
          <span className="mt-0.5 block text-xs text-[#827a88]">A payment provider will replace this prototype area later.</span>
        </div>
      </div>
    </div>

    <fieldset disabled className="mt-5 grid gap-4 opacity-65">
      <label className="grid gap-2 text-sm font-medium text-[#4f4856]">
        Card details
        <input
          type="text"
          placeholder="Payment provider not connected"
          className="min-h-13 w-full border border-black/[0.09] bg-[#faf9fb] px-4 text-sm outline-none placeholder:text-[#9a939f]"
        />
      </label>
      <div className="grid grid-cols-2 gap-4">
        <label className="grid gap-2 text-sm font-medium text-[#4f4856]">
          Expiry
          <input type="text" placeholder="MM / YY" className="min-h-13 border border-black/[0.09] bg-[#faf9fb] px-4 outline-none" />
        </label>
        <label className="grid gap-2 text-sm font-medium text-[#4f4856]">
          Security code
          <input type="text" placeholder="CVC" className="min-h-13 border border-black/[0.09] bg-[#faf9fb] px-4 outline-none" />
        </label>
      </div>
    </fieldset>

    <div className="mt-5 flex items-start gap-3 border-l-2 border-[#A855F7] pl-4 text-sm leading-relaxed text-[#77707f]">
      <CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#A855F7]" />
      Do not enter payment details. This checkout does not process or store card information.
    </div>
  </section>
);

const InvalidCheckout = () => (
  <div className="min-h-screen bg-white text-[#130321]">
    <Navbar />
    <main className="flex min-h-screen items-center justify-center px-6 pb-16 pt-28">
      <motion.div
        initial={{ opacity: 0, y: 25, filter: 'blur(7px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-2xl overflow-hidden border border-black/[0.07] bg-white p-8 text-center shadow-[0_35px_85px_-50px_rgba(13,2,25,0.6)] md:p-12"
      >
        <div className="pointer-events-none absolute left-1/2 top-[-30%] h-64 w-64 -translate-x-1/2 rounded-full bg-[#A855F7]/12 blur-[80px]" />
        <span className="relative mx-auto flex h-14 w-14 items-center justify-center bg-[#A855F7]/10 text-[#A855F7]">
          <PackageOpen className="h-6 w-6" />
        </span>
        <p className="relative mt-7 text-xs font-semibold uppercase tracking-[0.16em] text-[#A855F7]">Checkout unavailable</p>
        <h1 className="relative mt-3 text-[clamp(2.75rem,7vw,5.5rem)] font-semibold leading-[0.9] tracking-[-0.05em]">Product not found.</h1>
        <p className="relative mx-auto mt-5 max-w-lg text-base leading-relaxed text-[#6f6877]">
          The checkout link is missing a valid product or Complete Collection identifier.
        </p>
        <Link href="/products" className="relative mt-8 inline-flex min-h-13 items-center justify-center gap-3 bg-[#A855F7] px-7 py-3.5 font-medium text-white">
          <ArrowLeft className="h-5 w-5" />
          Return to Products
        </Link>
      </motion.div>
    </main>
  </div>
);

const CheckoutPrototype = ({ selection }: CheckoutPrototypeProps) => {
  if (!selection) {
    return <InvalidCheckout />;
  }

  const isBundle = selection.kind === 'bundle';
  const item = isBundle ? selection.bundle : selection.product;
  const previewImages = isBundle ? selection.bundle.previewImages : [selection.product.previewImage];
  const description = item.shortDescription;
  const price = item.price;
  const originalPrice = isBundle ? selection.bundle.originalPrice : selection.product.originalPrice;
  const backHref = isBundle ? '/products#complete-collection' : `/products/${selection.product.slug}`;
  const backLabel = isBundle ? 'Back to Complete Collection' : `Back to ${selection.product.title}`;
  const prototypeSuccessHref = isBundle
    ? `/purchase/success?bundle=${encodeURIComponent(selection.bundle.slug)}`
    : `/purchase/success?product=${encodeURIComponent(selection.product.slug)}`;

  return (
    <div className="min-h-screen overflow-x-clip bg-[#fefefe] text-[#130321] selection:bg-[#A855F7]/20 selection:text-[#130321]">
      <Navbar />
      <main className="pb-20 pt-24 md:pb-28 md:pt-28">
        <div className="mx-auto max-w-[1320px] px-5 md:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link href={backHref} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#6f6877] transition-colors hover:text-[#A855F7]">
              <ArrowLeft className="h-4 w-4" />
              {backLabel}
            </Link>
          </motion.div>

          <motion.header
            initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.75, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="mb-10 mt-5 md:mb-14"
          >
            <div className="mb-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5a4c65]">
              <span className="h-2 w-2 rounded-full bg-[#A855F7] shadow-[0_0_13px_rgba(168,85,247,0.75)]" />
              Prototype checkout
            </div>
            <h1 className="text-[clamp(3.2rem,8vw,7.2rem)] font-semibold leading-[0.84] tracking-[-0.055em]">
              Complete your
              <span className="block text-[#A855F7]">order.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#6f6877] md:text-lg">
              Review the selected design and explore the checkout layout. No payment or order will be created at this stage.
            </p>
          </motion.header>

          <div className="grid items-start gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 xl:gap-14">
            <motion.form
              onSubmit={(event) => event.preventDefault()}
              initial={{ opacity: 0, x: -28, filter: 'blur(7px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-6"
            >
              <section aria-labelledby="contact-heading" className="border border-black/[0.07] bg-white p-6 shadow-[0_24px_58px_-46px_rgba(13,2,25,0.45)] sm:p-8">
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#A855F7]">Step 01</p>
                    <h2 id="contact-heading" className="mt-2 text-2xl font-semibold tracking-[-0.03em] md:text-3xl">Contact details</h2>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#A855F7]/9 text-[#A855F7]">
                    <Mail className="h-5 w-5" />
                  </span>
                </div>
                <label className="mt-7 grid gap-2 text-sm font-medium text-[#4f4856]">
                  Email address
                  <input
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="min-h-14 w-full border border-black/[0.09] bg-white px-4 text-base outline-none transition-colors placeholder:text-[#aaa4ad] focus:border-[#A855F7]"
                  />
                </label>
                <p className="mt-3 text-xs leading-relaxed text-[#8c8592]">This prototype does not submit or store the email address.</p>
              </section>

              <PrototypePaymentMethod />

              <button
                type="submit"
                disabled
                title="Purchasing is not connected yet"
                className="inline-flex min-h-15 w-full cursor-not-allowed items-center justify-center gap-3 bg-[#A855F7] px-7 py-4 text-lg font-medium text-white opacity-90 shadow-[0_18px_42px_-20px_rgba(168,85,247,0.85)]"
              >
                <LockKeyhole className="h-5 w-5" />
                Complete Purchase
                <ArrowRight className="h-5 w-5" />
              </button>
              <p className="-mt-2 text-center text-xs leading-relaxed text-[#837c89]">Prototype only — no charge, order, or download will be created.</p>

              {/* Temporary development-only flow preview. Remove when a verified payment callback owns success navigation. */}
              <Link
                href={prototypeSuccessHref}
                className="-mt-2 inline-flex min-h-13 w-full items-center justify-center gap-3 border border-[#A855F7]/30 bg-[#A855F7]/[0.035] px-6 py-3 text-sm font-medium text-[#7e22ce] transition-colors hover:bg-[#A855F7]/8"
              >
                Preview Success State
                <span className="rounded-full bg-[#A855F7] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-white">Prototype</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.form>

            <motion.aside
              initial={{ opacity: 0, x: 28, filter: 'blur(7px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.8, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="border border-black/[0.07] bg-white p-6 shadow-[0_32px_72px_-48px_rgba(13,2,25,0.58)] sm:p-8 lg:sticky lg:top-24"
            >
              <div className="flex items-center justify-between gap-4 border-b border-black/[0.065] pb-5">
                <h2 className="text-2xl font-semibold tracking-[-0.03em] md:text-3xl">Order summary</h2>
                <span className="text-xs font-semibold uppercase tracking-[0.13em] text-[#A855F7]">USD</span>
              </div>

              <div className="mt-6 grid grid-cols-[112px_1fr] gap-5 sm:grid-cols-[132px_1fr]">
                {isBundle ? (
                  <div className="relative h-40 sm:h-44">
                    {previewImages.slice(0, 3).map((image, index) => (
                      <div
                        key={image}
                        className={`absolute top-1/2 aspect-[4/5] w-[72%] -translate-y-1/2 overflow-hidden bg-[#130321] shadow-[0_18px_30px_-18px_rgba(13,2,25,0.7)] ${
                          index === 0 ? 'left-0 -rotate-6' : index === 1 ? 'left-[17%] z-20 rotate-2' : 'right-0 z-10 rotate-6'
                        }`}
                      >
                        <Image src={image} alt="" fill sizes="110px" className="object-cover" />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#130321] shadow-[0_18px_35px_-23px_rgba(13,2,25,0.6)]">
                    <Image src={previewImages[0]} alt={`${item.title} preview`} fill sizes="132px" className="object-cover" />
                  </div>
                )}

                <div className="min-w-0 py-1">
                  <div className="inline-flex items-center gap-1.5 bg-[#A855F7]/8 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7e22ce]">
                    {isBundle ? <Layers3 className="h-3.5 w-3.5" /> : <FileImage className="h-3.5 w-3.5" />}
                    {isBundle ? `${selection.bundle.productCount} PSD files` : `${selection.product.category} PSD`}
                  </div>
                  <h3 className="mt-3 text-xl font-semibold leading-tight tracking-[-0.025em] sm:text-2xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#756e7b]">{description}</p>
                </div>
              </div>

              {isBundle && (
                <div className="mt-6 border-l-2 border-[#A855F7] bg-[#A855F7]/[0.035] px-4 py-3 text-sm leading-relaxed text-[#655e6c]">
                  {selection.bundle.collectionNote}
                </div>
              )}

              <dl className="mt-7 divide-y divide-black/[0.06] border-y border-black/[0.06]">
                <div className="flex items-center justify-between gap-5 py-4 text-sm">
                  <dt className="text-[#77707f]">Item price</dt>
                  <dd className="font-medium text-[#2c2135]">${price.toFixed(2)}</dd>
                </div>
                {originalPrice && originalPrice > price && (
                  <div className="flex items-center justify-between gap-5 py-4 text-sm">
                    <dt className="text-[#77707f]">Combined individual value</dt>
                    <dd className="text-[#99929f] line-through">${originalPrice.toFixed(2)}</dd>
                  </div>
                )}
              </dl>

              <div className="mt-6 flex items-end justify-between gap-6">
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#8c8592]">Total</span>
                  <span className="mt-1 block text-sm text-[#8c8592]">Prototype total</span>
                </div>
                <strong className="text-4xl font-semibold tracking-[-0.04em] text-[#A855F7] md:text-5xl">${price.toFixed(2)}</strong>
              </div>
            </motion.aside>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CheckoutPrototype;
