'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Contact from '@/components/Contact';
import type { PsdCategoryFilter, PsdProductWithGallery } from '../types';
import CategoryNavigation from './CategoryNavigation';
import ComparisonAndBenefits from './ComparisonAndBenefits';
import FeaturedBundle from './FeaturedBundle';
import PsdProductGrid from './PsdProductGrid';
import ProductsHero from './ProductsHero';
import StoreFaq from './StoreFaq';
import StoreFinalCta from './StoreFinalCta';
import TrustStrip from './TrustStrip';

type ProductsPageProps = {
  products: PsdProductWithGallery[];
};

const ProductsPage = ({ products }: ProductsPageProps) => {
  const [activeCategory, setActiveCategory] = useState<PsdCategoryFilter>('all');

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#130321] selection:bg-[#A855F7]/20 selection:text-[#130321]">
      <Navbar />
      <main>
        <ProductsHero />
        <TrustStrip />
        <FeaturedBundle />
        <CategoryNavigation activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
        <PsdProductGrid activeCategory={activeCategory} products={products} />
        <ComparisonAndBenefits />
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
