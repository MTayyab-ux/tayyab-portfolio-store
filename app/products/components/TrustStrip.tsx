'use client';

import { ArrowUpRight } from 'lucide-react';

const marqueeItems = [
  'Available for select projects',
  'Need a designer?',
  'Let\'s build something that stands out',
  'UI/UX · Branding · Social Media Design',
  'Have a project in mind?',
] as const;

const MarqueeGroup = ({ duplicate = false }: { duplicate?: boolean }) => (
  <div className="marquee-group" aria-hidden={duplicate || undefined}>
    {marqueeItems.map((item) => (
      <span key={item} className="marquee-item">
        <span>{item}</span>
        <span className="marquee-dot" aria-hidden="true" />
      </span>
    ))}
    {duplicate ? (
      <span className="marquee-cta-copy">
        Let&apos;s talk
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        <span className="marquee-dot" aria-hidden="true" />
      </span>
    ) : (
      <a href="#contact" className="marquee-cta">
        Let&apos;s talk
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        <span className="marquee-dot" aria-hidden="true" />
      </a>
    )}
  </div>
);

const HireMeMarquee = () => {
  return (
    <section data-products-hire-marquee aria-label="Freelance availability" className="relative z-50 -mt-[58px] pb-7 md:-mt-[70px] md:pb-9">
      <div className="marquee-shell relative overflow-hidden border-y border-white/10 bg-[linear-gradient(90deg,#0d0219_0%,#241033_48%,#130321_100%)] py-3.5 text-white shadow-[0_18px_42px_-30px_rgba(13,2,25,0.8)] md:py-4">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#0d0219] to-transparent sm:w-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#130321] to-transparent sm:w-20" />

        <div className="marquee-moving overflow-hidden">
          <div className="marquee-track">
            <MarqueeGroup />
            <MarqueeGroup duplicate />
          </div>
        </div>

        <div className="marquee-static px-5 text-center">
          <span>Available for select projects</span>
          <span className="marquee-dot" aria-hidden="true" />
          <a href="#contact" className="marquee-cta">
            Need a designer? Let&apos;s talk
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <style jsx global>{`
        [data-products-hire-marquee] .marquee-track {
          display: flex;
          width: max-content;
          will-change: transform;
          animation: products-hire-marquee 42s linear infinite;
        }

        [data-products-hire-marquee] .marquee-shell:hover .marquee-track {
          animation-play-state: paused;
        }

        [data-products-hire-marquee] .marquee-group {
          display: flex;
          flex-shrink: 0;
          align-items: center;
        }

        [data-products-hire-marquee] .marquee-item,
        [data-products-hire-marquee] .marquee-cta,
        [data-products-hire-marquee] .marquee-cta-copy {
          display: inline-flex;
          flex-shrink: 0;
          align-items: center;
          gap: 0.7rem;
          white-space: nowrap;
          padding-left: 0.9rem;
          color: rgba(255, 255, 255, 0.76);
          font-size: 0.76rem;
          font-weight: 500;
          letter-spacing: 0.105em;
          line-height: 1;
          text-transform: uppercase;
        }

        [data-products-hire-marquee] .marquee-cta {
          color: #d8b4fe;
          cursor: pointer;
          transition: color 180ms ease;
        }

        [data-products-hire-marquee] .marquee-cta:hover,
        [data-products-hire-marquee] .marquee-cta:focus-visible {
          color: #ffffff;
        }

        [data-products-hire-marquee] .marquee-cta:focus-visible {
          border-radius: 2px;
          outline: 2px solid #c084fc;
          outline-offset: 4px;
        }

        [data-products-hire-marquee] .marquee-dot {
          display: inline-block;
          width: 0.28rem;
          height: 0.28rem;
          flex: 0 0 auto;
          border-radius: 999px;
          background: #a855f7;
          box-shadow: 0 0 10px rgba(168, 85, 247, 0.65);
        }

        [data-products-hire-marquee] .marquee-static {
          display: none;
          min-height: 1.25rem;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          color: rgba(255, 255, 255, 0.78);
          font-size: 0.75rem;
          font-weight: 500;
          letter-spacing: 0.08em;
          line-height: 1.45;
          text-transform: uppercase;
        }

        @keyframes products-hire-marquee {
          from {
            transform: translate3d(0, 0, 0);
          }
          to {
            transform: translate3d(-50%, 0, 0);
          }
        }

        @media (min-width: 768px) {
          [data-products-hire-marquee] .marquee-item,
          [data-products-hire-marquee] .marquee-cta,
          [data-products-hire-marquee] .marquee-cta-copy {
            gap: 0.9rem;
            padding-left: 1.25rem;
            font-size: 0.82rem;
            letter-spacing: 0.12em;
          }

          [data-products-hire-marquee] .marquee-dot {
            width: 0.32rem;
            height: 0.32rem;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          [data-products-hire-marquee] .marquee-moving {
            display: none;
          }

          [data-products-hire-marquee] .marquee-static {
            display: flex;
          }
        }

        @media (max-width: 520px) and (prefers-reduced-motion: reduce) {
          [data-products-hire-marquee] .marquee-static > span:first-child,
          [data-products-hire-marquee] .marquee-static > .marquee-dot {
            display: none;
          }

          [data-products-hire-marquee] .marquee-static .marquee-cta {
            white-space: normal;
            padding-left: 0;
          }
        }
      `}</style>
    </section>
  );
};

export default HireMeMarquee;
