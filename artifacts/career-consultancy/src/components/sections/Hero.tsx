import { useEffect, useRef } from 'react';
import { Link } from 'wouter';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MoveRight, Star, TrendingUp, ShieldCheck, Target, Award, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !leftRef.current || !rightRef.current) return;

    const ctx = gsap.context(() => {
      // Left side entrance
      gsap.fromTo(leftRef.current!.children, 
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: "power3.out", delay: 2.5 } // delay after loader
      );

      // Right side widgets entrance
      gsap.fromTo('.hero-widget',
        { opacity: 0, scale: 0.8, y: 50 },
        { opacity: 1, scale: 1, y: 0, duration: 1, stagger: 0.1, ease: "back.out(1.7)", delay: 2.8 }
      );
      
      // Floating animation for widgets
      gsap.to('.hero-widget', {
        y: "-=15",
        duration: 2,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        stagger: {
          each: 0.2,
          from: "random"
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="relative min-h-[100dvh] pt-32 pb-20 overflow-hidden flex items-center bg-[#F7F9FC]"
    >
      {/* Background Orbs / Grid */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[100px] animate-pulse-glow" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-secondary/10 blur-[120px] animate-pulse-glow" style={{ animationDelay: '1s' }} />
        <div className="absolute top-[30%] right-[10%] w-[30%] h-[30%] rounded-full bg-accent/10 blur-[100px] animate-pulse-glow" style={{ animationDelay: '2s' }} />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Side: Content */}
          <div ref={leftRef} className="max-w-2xl">
            <div className="pill-badge">
              <ShieldCheck className="w-4 h-4 mr-2" />
              Trusted by 2500+ learners
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-foreground leading-[1.1] mb-6">
              Build Your Dream Career <br className="hidden sm:block" />
              <span className="text-gradient relative inline-block">
                With Confidence
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-secondary opacity-60" viewBox="0 0 200 12" fill="none">
                  <path d="M0,10 Q100,0 200,10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" />
                </svg>
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed max-w-xl">
              Career mentoring, industry training, resume optimization, interview preparation, and placement support tailored for your success.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link href="/services" className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white transition-all hover:scale-105 active:scale-95 bg-foreground rounded-full shadow-lg shadow-foreground/20 interactive group">
                Explore Programs
                <MoveRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/contact" className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-foreground bg-white border border-border/10 transition-all hover:bg-gray-50 hover:scale-105 active:scale-95 rounded-full shadow-sm interactive">
                Book Free Session
              </Link>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-border/10">
              {[
                { label: 'Students Trained', value: '2500+' },
                { label: 'Placements', value: '700+' },
                { label: 'Hiring Partners', value: '120+' },
                { label: 'Success Rate', value: '96%' },
              ].map((stat, i) => (
                <div key={i} className="flex flex-col gap-1">
                  <span className="text-2xl font-display font-bold text-foreground">{stat.value}</span>
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Floating Widgets */}
          <div ref={rightRef} className="relative h-[600px] w-full hidden lg:block perspective-[1000px]">
            {/* Widget 1: Resume Score */}
            <div className="hero-widget absolute top-10 left-10 glass-card rounded-2xl p-4 flex items-center gap-4 w-64 interactive hover:!scale-105 transition-transform z-20">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary relative">
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                  <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="3" fill="none" strokeOpacity="0.2" />
                  <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="3" fill="none" strokeDasharray="138" strokeDashoffset="20" className="text-primary" />
                </svg>
                <span className="font-bold text-sm">85</span>
              </div>
              <div>
                <h4 className="font-bold text-sm text-foreground">Resume Score</h4>
                <p className="text-xs text-muted-foreground">ATS Optimized</p>
              </div>
            </div>

            {/* Widget 2: Salary Insights */}
            <div className="hero-widget absolute top-32 right-0 glass-card rounded-2xl p-5 w-72 interactive hover:!scale-105 transition-transform z-30 shadow-xl shadow-primary/5">
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-bold text-sm text-foreground flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-secondary" />
                  Salary Insights
                </h4>
                <span className="text-xs font-medium text-emerald-500 bg-emerald-100 px-2 py-1 rounded-full">+24%</span>
              </div>
              <div className="flex items-end gap-2 mb-2">
                <span className="text-2xl font-display font-bold text-foreground">₹12.5L</span>
                <span className="text-xs text-muted-foreground mb-1">/year avg</span>
              </div>
              <div className="h-2 w-full bg-border/20 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-premium w-3/4 rounded-full" />
              </div>
            </div>

            {/* Widget 3: Interview Rating */}
            <div className="hero-widget absolute bottom-40 left-0 glass-card rounded-2xl p-4 flex items-center gap-4 w-56 interactive hover:!scale-105 transition-transform z-20">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                <Star className="w-6 h-6 fill-accent text-accent" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-foreground">Interview Rating</h4>
                <div className="flex gap-1 mt-1">
                  {[1,2,3,4].map(i => <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />)}
                  <Star className="w-3 h-3 fill-amber-400/30 text-amber-400/30" />
                </div>
              </div>
            </div>

            {/* Widget 4: Career Roadmap */}
            <div className="hero-widget absolute bottom-10 right-10 glass-card rounded-2xl p-5 w-64 interactive hover:!scale-105 transition-transform z-10">
              <h4 className="font-bold text-sm text-foreground flex items-center gap-2 mb-4">
                <Target className="w-4 h-4 text-primary" />
                Career Roadmap
              </h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white text-[10px]">✓</div>
                  <span className="text-sm font-medium text-foreground">Skill Assessment</span>
                </div>
                <div className="w-0.5 h-4 bg-primary/30 ml-3" />
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full border-2 border-primary text-primary flex items-center justify-center text-[10px]">2</div>
                  <span className="text-sm font-medium text-foreground">Mock Interviews</span>
                </div>
                <div className="w-0.5 h-4 bg-border/30 ml-3" />
                <div className="flex items-center gap-3 opacity-50">
                  <div className="w-6 h-6 rounded-full border-2 border-border flex items-center justify-center text-muted-foreground text-[10px]">3</div>
                  <span className="text-sm font-medium text-foreground">Placement</span>
                </div>
              </div>
            </div>

            {/* Central Graphic */}
            <div className="hero-widget absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-gradient-premium opacity-20 blur-[50px] z-0" />
            <div className="hero-widget absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 glass rounded-full flex items-center justify-center border-2 border-white/40 shadow-2xl z-10">
              <Award className="w-12 h-12 text-primary" />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
