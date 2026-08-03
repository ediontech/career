import { useEffect } from 'react';
import { PageTransition } from '@/components/layout/PageTransition';
import { Hero } from '@/components/sections/Hero';
import { TrustMarquee } from '@/components/sections/TrustMarquee';
import { AboutTimeline } from '@/components/sections/AboutTimeline';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { Courses } from '@/components/sections/Courses';
import { ProcessTimeline } from '@/components/sections/ProcessTimeline';
import { SuccessStories } from '@/components/sections/SuccessStories';
import { Pricing } from '@/components/sections/Pricing';
import { Faq } from '@/components/sections/Faq';
import { Newsletter } from '@/components/sections/Newsletter';

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <PageTransition>
      <div className="flex flex-col w-full">
        <Hero />
        <TrustMarquee />
        <AboutTimeline />
        <WhyChooseUs />
        <ServicesGrid />
        <Courses />
        <ProcessTimeline />
        <SuccessStories />
        <Pricing />
        <Faq />
        <Newsletter />
      </div>
    </PageTransition>
  );
}
