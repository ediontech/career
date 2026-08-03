import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'wouter';
import { Layers, FileEdit, Linkedin, Mic, Users, Code, Building, Briefcase, GraduationCap, Map, RefreshCw } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  { title: 'Career Counseling', icon: Users, height: 'h-64' },
  { title: 'Resume Writing', icon: FileEdit, height: 'h-48' },
  { title: 'ATS Resume', icon: Layers, height: 'h-56' },
  { title: 'LinkedIn Optimization', icon: Linkedin, height: 'h-64' },
  { title: 'Interview Preparation', icon: Mic, height: 'h-56' },
  { title: 'Technical Training', icon: Code, height: 'h-72' },
  { title: 'Corporate Training', icon: Building, height: 'h-48' },
  { title: 'Placement Assistance', icon: Briefcase, height: 'h-64' },
  { title: 'Internship Program', icon: GraduationCap, height: 'h-56' },
  { title: 'Career Roadmap', icon: Map, height: 'h-48' },
  { title: 'Career Switch Guidance', icon: RefreshCw, height: 'h-64' },
];

export function ServicesGrid() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const cards = containerRef.current.querySelectorAll('.service-card');
    
    gsap.fromTo(cards,
      { opacity: 0, y: 30, scale: 0.95 },
      {
        opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.05, ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        }
      }
    );
  }, []);

  return (
    <section className="py-24 sm:py-32 bg-white relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="pill-badge">Our Services</div>
            <h2 className="text-4xl sm:text-5xl font-display font-bold text-foreground mb-6">
              Comprehensive <span className="text-gradient">Solutions</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to accelerate your career, neatly packaged into expert-led services.
            </p>
          </div>
          <Link href="/services">
            <button className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-foreground bg-white border border-border/10 transition-all hover:bg-gray-50 hover:-translate-y-1 rounded-full shadow-sm interactive whitespace-nowrap">
              View All Services
            </button>
          </Link>
        </div>

        {/* Masonry Layout via CSS columns */}
        <div 
          ref={containerRef}
          className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6"
        >
          {services.map((service, idx) => (
            <div 
              key={idx} 
              className={`service-card ${service.height} break-inside-avoid relative rounded-3xl p-6 overflow-hidden group interactive bg-[#F7F9FC] border border-border/5 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all duration-500`}
            >
              {/* Hover morph background */}
              <div className="absolute inset-0 bg-gradient-premium opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" />
              
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-primary group-hover:text-white group-hover:bg-white/20 transition-colors duration-300 shadow-sm">
                  <service.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-display font-bold text-foreground group-hover:text-white transition-colors duration-300">
                    {service.title}
                  </h3>
                  <div className="w-8 h-1 bg-primary rounded-full mt-4 group-hover:bg-white transition-colors duration-300 group-hover:w-16 ease-out" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
