import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass, Target, BookOpen, FileCheck, Users, Briefcase } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const journeySteps = [
  {
    title: 'Career Discovery',
    desc: 'Identify your true potential and align it with market demands.',
    icon: Compass,
    color: 'text-primary',
    bg: 'bg-primary/10',
    align: 'left'
  },
  {
    title: 'Skill Assessment',
    desc: 'Evaluate current proficiency and find the knowledge gaps.',
    icon: Target,
    color: 'text-secondary',
    bg: 'bg-secondary/10',
    align: 'right'
  },
  {
    title: 'Training',
    desc: 'Hands-on learning with industry-relevant curriculum and projects.',
    icon: BookOpen,
    color: 'text-accent',
    bg: 'bg-accent/10',
    align: 'left'
  },
  {
    title: 'Resume Building',
    desc: 'Create an ATS-friendly, impactful professional summary.',
    icon: FileCheck,
    color: 'text-emerald-500',
    bg: 'bg-emerald-100',
    align: 'right'
  },
  {
    title: 'Mock Interviews',
    desc: 'Practice with experts to gain confidence and receive feedback.',
    icon: Users,
    color: 'text-amber-500',
    bg: 'bg-amber-100',
    align: 'left'
  },
  {
    title: 'Placement Assistance',
    desc: 'Direct connections with top hiring partners and offer negotiation.',
    icon: Briefcase,
    color: 'text-primary',
    bg: 'bg-primary/10',
    align: 'right'
  }
];

export function AboutTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !lineRef.current) return;

    const steps = containerRef.current.querySelectorAll('.timeline-step');
    
    // Animate the line drawing
    gsap.fromTo(lineRef.current,
      { height: "0%" },
      {
        height: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 50%",
          end: "bottom 80%",
          scrub: 1,
        }
      }
    );

    // Animate each step fading in
    steps.forEach((step, idx) => {
      gsap.fromTo(step,
        { opacity: 0, x: idx % 2 === 0 ? -50 : 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: step,
            start: "top 80%",
          }
        }
      );
    });

  }, []);

  return (
    <section className="py-24 sm:py-32 bg-white relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="pill-badge">The Journey</div>
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-foreground mb-6">
            Your Path to <span className="text-gradient">Success</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            A structured, step-by-step methodology designed to take you from uncertainty to a confirmed offer letter.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto" ref={containerRef}>
          {/* Central Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-border/20 -translate-x-1/2 rounded-full overflow-hidden">
            <div ref={lineRef} className="absolute top-0 left-0 w-full bg-gradient-premium" />
          </div>

          <div className="space-y-12 md:space-y-24">
            {journeySteps.map((step, idx) => (
              <div key={idx} className={`timeline-step relative flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-16 ${step.align === 'right' ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Node */}
                <div className="absolute left-4 md:left-1/2 top-0 md:top-1/2 w-10 h-10 -translate-x-1/2 md:-translate-y-1/2 bg-white border-4 border-primary rounded-full z-10 flex items-center justify-center shadow-lg shadow-primary/20">
                  <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
                </div>

                {/* Content */}
                <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${step.align === 'left' ? 'md:text-right' : 'md:text-left'}`}>
                  <div className={`glass-card p-8 rounded-3xl hover:-translate-y-1 transition-transform interactive inline-block w-full text-left`}>
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 ${step.bg} ${step.color}`}>
                      <step.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-display font-bold text-foreground mb-3">{step.title}</h3>
                    <p className="text-muted-foreground">{step.desc}</p>
                  </div>
                </div>

                {/* Empty Space for layout */}
                <div className="hidden md:block w-1/2" />
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
