import { useEffect } from 'react';
import { PageTransition } from '@/components/layout/PageTransition';
import { AboutTimeline } from '@/components/sections/AboutTimeline';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';

export default function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <PageTransition>
      <div className="pt-32 pb-12 bg-[#F7F9FC]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
          <h1 className="text-5xl sm:text-6xl font-display font-bold text-foreground mb-6">
            Our <span className="text-gradient">Story</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            We are a team of industry veterans passionate about bridging the gap between education and employment. Our mission is to empower professionals to reach their highest potential.
          </p>
        </div>
      </div>
      <AboutTimeline />
      <WhyChooseUs />
    </PageTransition>
  );
}
