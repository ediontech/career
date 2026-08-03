import { Link } from 'wouter';

const companies = [
  "Infosys", "TCS", "Wipro", "IBM", "HCL", 
  "Deloitte", "Capgemini", "Cognizant", "Tech Mahindra", "Accenture"
];

export function TrustMarquee() {
  return (
    <section className="py-12 bg-white border-y border-border/10 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <p className="text-center text-sm font-medium text-muted-foreground uppercase tracking-widest">
          Our Alumni Work At Top Global Companies
        </p>
      </div>
      
      <div className="relative flex overflow-x-hidden group">
        {/* Left and Right Fade overlays */}
        <div className="absolute top-0 left-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        {/* First Marquee Track */}
        <div className="animate-marquee flex items-center whitespace-nowrap">
          {companies.map((company, index) => (
            <div key={index} className="mx-8 sm:mx-12 lg:mx-16 flex items-center justify-center interactive group-hover:cursor-default">
              <span className="text-2xl sm:text-3xl font-display font-bold text-muted-foreground/40 transition-all duration-300 hover:text-primary hover:scale-110 grayscale hover:grayscale-0">
                {company}
              </span>
            </div>
          ))}
        </div>

        {/* Second Marquee Track (clone for infinite loop) */}
        <div className="animate-marquee flex items-center whitespace-nowrap" aria-hidden="true">
          {companies.map((company, index) => (
            <div key={index + companies.length} className="mx-8 sm:mx-12 lg:mx-16 flex items-center justify-center interactive">
              <span className="text-2xl sm:text-3xl font-display font-bold text-muted-foreground/40 transition-all duration-300 hover:text-primary hover:scale-110 grayscale hover:grayscale-0">
                {company}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
