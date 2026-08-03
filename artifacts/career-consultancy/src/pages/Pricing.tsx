import { useEffect } from 'react';
import { PageTransition } from '@/components/layout/PageTransition';
import { Pricing as PricingSection } from '@/components/sections/Pricing';
import { Faq as FaqSection } from '@/components/sections/Faq';

export default function PricingPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <PageTransition>
      <div className="pt-32 pb-12 bg-[#F7F9FC]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
          <h1 className="text-5xl sm:text-6xl font-display font-bold text-foreground mb-6">
            Simple <span className="text-gradient">Pricing</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            No hidden fees. Just transparent pricing that gives you the best return on your investment: a high-paying career.
          </p>
        </div>
      </div>
      <PricingSection />
      <FaqSection />
    </PageTransition>
  );
}
