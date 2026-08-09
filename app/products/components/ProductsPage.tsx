'use client';

import Navbar from '@/components/Navbar';
import Contact from '@/components/Contact';
import CategoryNavigation from './CategoryNavigation';
import ComparisonAndBenefits from './ComparisonAndBenefits';
import FramerComingSoon from './FramerComingSoon';
import FeaturedBundle from './FeaturedBundle';
import PsdProductGrid from './PsdProductGrid';
import ProductsHero from './ProductsHero';
import StoreFaq from './StoreFaq';
import StoreFinalCta from './StoreFinalCta';
import TrustStrip from './TrustStrip';

const ProductsPage = () => {
  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#130321] selection:bg-[#A855F7]/20 selection:text-[#130321]">
      <Navbar />
      <main>
        <ProductsHero />
        <TrustStrip />
        <CategoryNavigation />
        <FeaturedBundle />
        <PsdProductGrid />
        <ComparisonAndBenefits />
        <FramerComingSoon />
        <StoreFaq />
        <StoreFinalCta />
      </main>
      <div className="relative -mt-16 md:-mt-24">
        <Contact />
      </div>
    </div>
  );
};

export default ProductsPage;
