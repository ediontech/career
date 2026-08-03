import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { UserCheck, BookOpen, MonitorPlay, Search, FileText, Linkedin, MessageSquare, Briefcase, GraduationCap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    title: 'Industry Experts',
    desc: 'Learn directly from professionals working at top tech and Fortune 500 companies.',
    icon: UserCheck,
    colSpan: 'md:col-span-2 lg:col-span-2',
    color: 'text-primary',
    bg: 'bg-primary/10'
  },
  {
    title: 'Corporate Trainers',
    desc: 'Specialized corporate training methodologies tailored for freshers and working professionals.',
    icon: BookOpen,
    colSpan: 'md:col-span-1 lg:col-span-1',
    color: 'text-secondary',
    bg: 'bg-secondary/10'
  },
  {
    title: 'Live Projects',
    desc: 'Work on real-world industry problems to build a strong, hands-on portfolio.',
    icon: MonitorPlay,
    colSpan: 'md:col-span-1 lg:col-span-1',
    color: 'text-accent',
    bg: 'bg-accent/10'
  },
  {
    title: 'ATS Optimization',
    desc: 'Beat the bots. We create resumes that pass Applicant Tracking Systems with flying colors.',
    icon: Search,
    colSpan: 'md:col-span-2 lg:col-span-2',
    color: 'text-emerald-500',
    bg: 'bg-emerald-100'
  },
  {
    title: 'Resume Building',
    desc: 'Craft a compelling narrative that showcases your strengths and professional journey.',
    icon: FileText,
    colSpan: 'md:col-span-2 lg:col-span-1',
    color: 'text-amber-500',
    bg: 'bg-amber-100'
  },
  {
    title: 'LinkedIn Branding',
    desc: 'Optimize your profile to attract recruiters and build a strong professional network.',
    icon: Linkedin,
    colSpan: 'md:col-span-1 lg:col-span-2',
    color: 'text-blue-500',
    bg: 'bg-blue-100'
  },
  {
    title: 'Mock Interviews',
    desc: 'Practice with industry veterans to build confidence and refine your communication.',
    icon: MessageSquare,
    colSpan: 'md:col-span-1 lg:col-span-1',
    color: 'text-rose-500',
    bg: 'bg-rose-100'
  },
  {
    title: 'Placement Support',
    desc: 'End-to-end assistance from application to offer letter negotiation.',
    icon: Briefcase,
    colSpan: 'md:col-span-2 lg:col-span-2',
    color: 'text-primary',
    bg: 'bg-primary/10'
  },
  {
    title: 'Lifetime Guidance',
    desc: 'Your career journey doesnt end at placement. We provide ongoing mentorship.',
    icon: GraduationCap,
    colSpan: 'md:col-span-3 lg:col-span-3',
    color: 'text-accent',
    bg: 'bg-accent/10'
  }
];

export function WhyChooseUs() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const cards = containerRef.current.querySelectorAll('.bento-card');
    
    gsap.fromTo(cards, 
      { opacity: 0, y: 50, scale: 0.95 },
      {
        opacity: 1, 
        y: 0, 
        scale: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        }
      }
    );

    // Spotlight effect
    const handleMouseMove = (e: MouseEvent) => {
      cards.forEach((card) => {
        const rect = (card as HTMLElement).getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        (card as HTMLElement).style.setProperty("--mouse-x", `${x}px`);
        (card as HTMLElement).style.setProperty("--mouse-y", `${y}px`);
      });
    };

    containerRef.current.addEventListener('mousemove', handleMouseMove);
    return () => {
      containerRef.current?.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <section className="py-24 sm:py-32 bg-[#F7F9FC] relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24">
          <div className="pill-badge">Why Choose Us</div>
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-foreground mb-6">
            The <span className="text-gradient">Advantage</span> of Learning with Us
          </h2>
          <p className="text-lg text-muted-foreground">
            We don't just teach. We mentor, guide, and accelerate your career using proven methodologies and industry insights.
          </p>
        </div>

        <div 
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 auto-rows-[minmax(180px,auto)]"
        >
          {features.map((feature, idx) => (
            <div 
              key={idx} 
              className={`bento-card relative glass-card rounded-3xl p-8 overflow-hidden group interactive hover:-translate-y-1 transition-all duration-300 ${feature.colSpan} border border-border/10`}
            >
              {/* Spotlight background */}
              <div 
                className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100 z-0"
                style={{
                  background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(255,255,255,0.8), transparent 40%)`
                }}
              />
              
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 ${feature.bg} ${feature.color} group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-display font-bold text-foreground mb-3">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
