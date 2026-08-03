import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { id: '01', title: 'Register', desc: 'Sign up and share your career goals with us.' },
  { id: '02', title: 'Assessment', desc: 'Take a comprehensive skill and personality test.' },
  { id: '03', title: 'Training', desc: 'Undergo rigorous, industry-aligned upskilling.' },
  { id: '04', title: 'Resume', desc: 'Craft an ATS-optimized, high-impact resume.' },
  { id: '05', title: 'Interviews', desc: 'Participate in multiple expert-led mock interviews.' },
  { id: '06', title: 'Placement', desc: 'Land your dream job with our network of partners.' },
];

export function ProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !trackRef.current || !progressRef.current) return;

    // Horizontal scroll animation
    const track = trackRef.current;
    
    // We animate the track horizontally if it overflows, or we just animate the progress bar
    gsap.fromTo(progressRef.current,
      { width: "0%" },
      {
        width: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top center",
          end: "bottom center",
          scrub: 1,
        }
      }
    );

    const stepNodes = containerRef.current.querySelectorAll('.process-step');
    stepNodes.forEach((node, i) => {
      gsap.fromTo(node,
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0,
          scrollTrigger: {
            trigger: node,
            start: "left center", // Assuming horizontal scroll if we used horizontal layout
            // Since it's standard vertical scroll but horizontal layout:
            containerAnimation: undefined, // unless we build a full horizontal section
          }
        }
      );
      // Wait, simple vertical scroll trigger for horizontal layout:
      gsap.fromTo(node, { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.6,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        },
        delay: i * 0.1
      });
    });

  }, []);

  return (
    <section className="py-24 sm:py-32 bg-[#F7F9FC] relative overflow-hidden" ref={containerRef}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="pill-badge">How It Works</div>
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-foreground mb-6">
            A Proven <span className="text-gradient">Process</span>
          </h2>
        </div>

        <div className="relative">
          {/* Progress Track */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-border/10 -translate-y-1/2 hidden lg:block rounded-full overflow-hidden">
            <div ref={progressRef} className="absolute top-0 left-0 h-full bg-gradient-premium" />
          </div>

          <div ref={trackRef} className="flex flex-col lg:flex-row justify-between gap-8 lg:gap-4 relative z-10">
            {steps.map((step) => (
              <div key={step.id} className="process-step flex flex-col items-center text-center flex-1 group">
                <div className="w-16 h-16 rounded-full bg-white border-4 border-[#F7F9FC] shadow-lg flex items-center justify-center font-display font-bold text-lg text-primary mb-6 transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white interactive">
                  {step.id}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
