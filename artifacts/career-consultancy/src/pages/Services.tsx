import { useEffect } from 'react';
import { PageTransition } from '@/components/layout/PageTransition';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { Courses } from '@/components/sections/Courses';

export default function Services() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <PageTransition>
      <div className="pt-32 pb-12 bg-[#F7F9FC]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
          <h1 className="text-5xl sm:text-6xl font-display font-bold text-foreground mb-6">
            Our <span className="text-gradient">Services</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Discover our tailored programs and services designed to help you land your dream job faster.
          </p>
        </div>
      </div>
      <ServicesGrid />
      <Courses />
    </PageTransition>
  );
}
