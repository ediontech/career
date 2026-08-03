import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'wouter';
import { Code2, Megaphone, Search, LineChart, Layout, ShieldAlert, Cloud, Cpu, Briefcase, UserCheck } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const programs = [
  { name: 'Software Dev', icon: Code2 },
  { name: 'Digital Marketing', icon: Megaphone },
  { name: 'SEO', icon: Search },
  { name: 'Data Analytics', icon: LineChart },
  { name: 'UI/UX Design', icon: Layout },
  { name: 'Cyber Security', icon: ShieldAlert },
  { name: 'Cloud Computing', icon: Cloud },
  { name: 'AI & ML', icon: Cpu },
  { name: 'Business Dev', icon: Briefcase },
  { name: 'HR', icon: UserCheck },
];

export function Courses() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const items = containerRef.current.querySelectorAll('.course-item');
    
    gsap.fromTo(items,
      { opacity: 0, scale: 0.5, rotation: -45 },
      {
        opacity: 1, scale: 1, rotation: 0, duration: 0.8, stagger: 0.05, ease: "back.out(1.5)",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        }
      }
    );
  }, []);

  return (
    <section className="py-24 sm:py-32 bg-[#0F172A] relative overflow-hidden">
      {/* Dark background for contrast, using primary/secondary gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-accent/20 blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-20 text-white">
          <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium text-white bg-white/10 border border-white/20 mb-4">
            Specialized Programs
          </div>
          <h2 className="text-4xl sm:text-5xl font-display font-bold mb-6">
            Master Skills That <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">Matter</span>
          </h2>
          <p className="text-lg text-slate-300">
            Intensive, industry-aligned training programs designed to make you job-ready from day one.
          </p>
        </div>

        <div 
          ref={containerRef}
          className="flex flex-wrap justify-center gap-6 md:gap-8 max-w-5xl mx-auto"
        >
          {programs.map((program, idx) => (
            <Link key={idx} href="/services">
              <div className="course-item group interactive cursor-pointer flex flex-col items-center gap-4 w-32 sm:w-40">
                <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-white/5 border border-white/10 flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:border-primary/50 group-hover:bg-primary/10 overflow-hidden">
                  
                  {/* Rotating Gradient Border on Hover */}
                  <div className="absolute inset-[-50%] bg-[conic-gradient(from_0deg,transparent,theme(colors.primary.DEFAULT),theme(colors.secondary.DEFAULT),transparent)] opacity-0 group-hover:opacity-100 group-hover:animate-[spin_4s_linear_infinite] transition-opacity duration-300" />
                  <div className="absolute inset-[2px] rounded-full bg-[#131B2D] z-10 flex items-center justify-center">
                    <program.icon className="w-8 h-8 sm:w-10 sm:h-10 text-white group-hover:text-secondary transition-colors duration-300" />
                  </div>
                </div>
                <span className="text-sm font-medium text-slate-300 group-hover:text-white text-center transition-colors">
                  {program.name}
                </span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
