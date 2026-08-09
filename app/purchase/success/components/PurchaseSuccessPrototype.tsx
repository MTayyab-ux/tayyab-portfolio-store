'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  CircleAlert,
  Download,
  FileQuestion,
  Layers3,
  Mail,
  PackageCheck,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import type { CheckoutSelection } from '@/checkout/checkout-selection';

type PurchaseSuccessPrototypeProps = {
  selection: CheckoutSelection | null;
};

const ConfirmationNotFound = () => (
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
          <FileQuestion className="h-6 w-6" />
        </span>
        <p className="relative mt-7 text-xs font-semibold uppercase tracking-[0.16em] text-[#A855F7]">Success preview unavailable</p>
        <h1 className="relative mt-3 text-[clamp(2.65rem,7vw,5.4rem)] font-semibold leading-[0.9] tracking-[-0.05em]">Confirmation not found.</h1>
        <p className="relative mx-auto mt-5 max-w-lg text-base leading-relaxed text-[#6f6877]">
          This prototype link is missing one valid product or Complete Collection identifier.
        </p>
        <Link href="/products" className="relative mt-8 inline-flex min-h-13 items-center justify-center gap-3 bg-[#A855F7] px-7 py-3.5 font-medium text-white">
          <ArrowLeft className="h-5 w-5" />
          Return to Products
        </Link>
      </motion.div>
    </main>
  </div>
);

const PurchaseSuccessPrototype = ({ selection }: PurchaseSuccessPrototypeProps) => {
  if (!selection) {
    return <ConfirmationNotFound />;
  }

  const isBundle = selection.kind === 'bundle';
  const item = isBundle ? selection.bundle : selection.product;
  const previewImages = isBundle ? selection.bundle.previewImages : [selection.product.previewImage];
  const downloadLabel = isBundle ? 'Download Complete Collection' : 'Download PSD';

  return (
    <div className="min-h-screen overflow-x-clip bg-[#fefefe] text-[#130321] selection:bg-[#A855F7]/20 selection:text-[#130321]">
      <Navbar />
      <main className="relative overflow-hidden px-5 pb-24 pt-28 md:px-8 md:pb-32 md:pt-32">
        <div className="pointer-events-none absolute left-1/2 top-8 h-[520px] w-[70%] -translate-x-1/2 rounded-full bg-[#A855F7]/8 blur-[130px]" />
        <div className="relative mx-auto max-w-[1120px]">
          <motion.header
            initial={{ opacity: 0, y: 24, filter: 'blur(7px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-4xl text-center"
          >
            <div className="relative mx-auto flex h-24 w-24 items-center justify-center md:h-28 md:w-28">
              <span className="absolute inset-0 rounded-full bg-[#A855F7]/10" />
              <span className="absolute inset-3 rounded-full border border-[#A855F7]/25 bg-white shadow-[0_20px_45px_-25px_rgba(168,85,247,0.75)]" />
              <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#A855F7] text-white md:h-16 md:w-16">
                <Check className="h-7 w-7 md:h-8 md:w-8" strokeWidth={2.5} />
              </span>
            </div>

            <div className="mt-6 inline-flex items-center gap-2 bg-[#A855F7]/9 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#7e22ce]">
              <PackageCheck className="h-3.5 w-3.5" />
              Prototype success state
            </div>
            <h1 className="mt-5 text-[clamp(3.4rem,8vw,7.4rem)] font-semibold leading-[0.84] tracking-[-0.055em]">
              Payment
              <span className="block text-[#A855F7]">Successful.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#6f6877] md:text-lg">
              This is a visual flow preview. No payment was processed, no order was verified, and no downloadable file has been issued.
            </p>
          </motion.header>

          <motion.section
            initial={{ opacity: 0, y: 35, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.85, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 overflow-hidden border border-black/[0.07] bg-white shadow-[0_38px_90px_-55px_rgba(13,2,25,0.65)] md:mt-16"
          >
            <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
              <div className="relative flex min-h-[390px] items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_45%,rgba(168,85,247,0.17),transparent_68%)] p-8 md:min-h-[500px] md:p-12">
                <div className="absolute left-[-8%] top-[12%] h-40 w-40 rounded-full bg-[#A855F7]/10 blur-[55px]" />
                {isBundle ? (
                  <div className="relative h-[310px] w-full max-w-[420px] md:h-[390px]">
                    {previewImages.slice(0, 5).map((image, index) => {
                      const positions = [
                        'left-[1%] top-[17%] -rotate-[8deg] z-10',
                        'left-[20%] top-[2%] rotate-[3deg] z-30',
                        'right-[19%] top-[14%] -rotate-[2deg] z-20',
                        'right-[1%] top-[23%] rotate-[7deg] z-10',
                        'left-[34%] bottom-[-2%] rotate-[5deg] z-40',
                      ];
                      return (
                        <div key={image} className={`absolute aspect-[4/5] w-[31%] overflow-hidden bg-[#130321] shadow-[0_25px_45px_-24px_rgba(13,2,25,0.75)] ${positions[index]}`}>
                          <Image src={image} alt="" fill sizes="150px" className="object-cover" />
                        </div>
                      );
                    })}
                    <div className="absolute bottom-[5%] right-[2%] z-50 flex h-20 w-20 flex-col items-center justify-center rounded-full border-4 border-white bg-[#A855F7] text-center text-white shadow-[0_0_0_8px_rgba(168,85,247,0.13),0_18px_35px_rgba(13,2,25,0.3)]">
                      <strong className="text-xl leading-none">{selection.bundle.productCount}</strong>
                      <span className="mt-1 text-[9px] font-semibold uppercase tracking-wide">PSD files</span>
                    </div>
                  </div>
                ) : (
                  <div className="relative aspect-[4/5] w-full max-w-[340px] overflow-hidden bg-[#130321] shadow-[0_30px_55px_-30px_rgba(13,2,25,0.75)]">
                    <Image src={previewImages[0]} alt={`${item.title} preview`} fill sizes="(max-width: 1023px) 80vw, 340px" className="object-cover" priority />
                  </div>
                )}
              </div>

              <div className="flex flex-col p-7 sm:p-9 md:p-12">
                <div className="inline-flex w-fit items-center gap-2 bg-[#A855F7]/8 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#7e22ce]">
                  {isBundle ? <Layers3 className="h-3.5 w-3.5" /> : <PackageCheck className="h-3.5 w-3.5" />}
                  {isBundle ? 'Current PSD collection' : `${selection.product.category} PSD`}
                </div>
                <h2 className="mt-5 text-[clamp(2.5rem,5vw,5.2rem)] font-semibold leading-[0.89] tracking-[-0.05em]">{item.title}</h2>
                <p className="mt-5 text-base leading-relaxed text-[#6f6877]">{item.shortDescription}</p>

                {isBundle && (
                  <div className="mt-6 border-l-2 border-[#A855F7] bg-[#A855F7]/[0.035] px-4 py-3 text-sm leading-relaxed text-[#655e6c]">
                    {selection.bundle.collectionNote}
                  </div>
                )}

                <div className="mt-7 flex items-end justify-between gap-5 border-y border-black/[0.065] py-5">
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#8c8592]">Amount paid</span>
                    <span className="mt-1 block text-xs text-[#9a939f]">Prototype amount</span>
                  </div>
                  <strong className="text-4xl font-semibold tracking-[-0.04em] text-[#A855F7] md:text-5xl">${item.price.toFixed(2)}</strong>
                </div>

                <div className="mt-6 flex items-start gap-3 bg-[#faf9fb] p-4 text-sm leading-relaxed text-[#655e6c]">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#A855F7]" />
                  A confirmation message would be sent to the buyer email after real payment and order verification are connected.
                </div>

                <div className="mt-auto pt-7">
                  {/* Placeholder only: replace with a server-authorized download action after order verification. */}
                  <button
                    type="button"
                    disabled
                    title="Secure downloads are not connected yet"
                    className="inline-flex min-h-14 w-full cursor-not-allowed items-center justify-center gap-3 bg-[#A855F7] px-6 py-4 text-base font-medium text-white opacity-90 shadow-[0_18px_42px_-20px_rgba(168,85,247,0.85)]"
                  >
                    <Download className="h-5 w-5" />
                    {downloadLabel}
                  </button>
                  <div className="mt-3 flex items-start justify-center gap-2 text-center text-xs leading-relaxed text-[#8c8592]">
                    <CircleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A855F7]" />
                    Visual placeholder only. No public PSD or ZIP URL is attached.
                  </div>
                  <Link href="/products" className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-3 border border-black/[0.08] bg-white px-6 py-3 font-medium text-[#130321] transition-colors hover:border-[#A855F7]/35 hover:text-[#7e22ce]">
                    <ArrowLeft className="h-4 w-4" />
                    Back to Products
                  </Link>
                </div>
              </div>
            </div>
          </motion.section>
        </div>
      </main>
    </div>
  );
};

export default PurchaseSuccessPrototype;
