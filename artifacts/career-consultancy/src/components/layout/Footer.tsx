import { Link } from 'wouter';
import { Linkedin, Twitter, Instagram, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative bg-white pt-24 pb-12 overflow-hidden border-t border-border/10">
      {/* Animated Wave Background */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-premium opacity-50" />
      <div className="absolute top-0 left-0 right-0 overflow-hidden h-24 -mt-1 opacity-20 pointer-events-none">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute bottom-0 w-full h-full">
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            className="fill-primary"
          ></path>
        </svg>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Company Info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group interactive inline-flex">
              <div className="w-8 h-8 rounded-lg bg-gradient-premium rotate-45 flex items-center justify-center transition-transform group-hover:rotate-90">
                <div className="w-3 h-3 bg-white rounded-full -rotate-45" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-foreground ml-1">CareerEdge</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              Empowering ambitious professionals to land their dream roles through world-class career consulting, training, and placement assistance.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors interactive">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors interactive">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-muted-foreground hover:text-accent hover:bg-accent/10 transition-colors interactive">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors interactive">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-semibold text-foreground mb-6">Services</h3>
            <ul className="space-y-4">
              <li><Link href="/services"><span className="text-muted-foreground hover:text-primary transition-colors text-sm interactive cursor-pointer">Resume Optimization</span></Link></li>
              <li><Link href="/services"><span className="text-muted-foreground hover:text-primary transition-colors text-sm interactive cursor-pointer">Interview Preparation</span></Link></li>
              <li><Link href="/services"><span className="text-muted-foreground hover:text-primary transition-colors text-sm interactive cursor-pointer">LinkedIn Branding</span></Link></li>
              <li><Link href="/services"><span className="text-muted-foreground hover:text-primary transition-colors text-sm interactive cursor-pointer">Placement Assistance</span></Link></li>
              <li><Link href="/services"><span className="text-muted-foreground hover:text-primary transition-colors text-sm interactive cursor-pointer">Technical Training</span></Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-display font-semibold text-foreground mb-6">Resources</h3>
            <ul className="space-y-4">
              <li><Link href="/about"><span className="text-muted-foreground hover:text-primary transition-colors text-sm interactive cursor-pointer">About Us</span></Link></li>
              <li><Link href="/blog"><span className="text-muted-foreground hover:text-primary transition-colors text-sm interactive cursor-pointer">Career Blog</span></Link></li>
              <li><Link href="/faq"><span className="text-muted-foreground hover:text-primary transition-colors text-sm interactive cursor-pointer">FAQ</span></Link></li>
              <li><Link href="/pricing"><span className="text-muted-foreground hover:text-primary transition-colors text-sm interactive cursor-pointer">Pricing Plans</span></Link></li>
              <li><Link href="/contact"><span className="text-muted-foreground hover:text-primary transition-colors text-sm interactive cursor-pointer">Contact Us</span></Link></li>
            </ul>
          </div>

          {/* Mini Newsletter */}
          <div>
            <h3 className="font-display font-semibold text-foreground mb-6">Stay Updated</h3>
            <p className="text-muted-foreground text-sm mb-4">
              Subscribe to our newsletter for the latest career tips and job opportunities.
            </p>
            <form className="relative flex items-center" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email address" 
                className="w-full bg-background border border-border/10 rounded-full py-3 pl-4 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all interactive"
              />
              <button 
                type="submit"
                className="absolute right-1 w-9 h-9 bg-primary text-white rounded-full flex items-center justify-center hover:bg-primary/90 transition-colors interactive"
              >
                &rarr;
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-border/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            &copy; {new Date().getFullYear()} CareerEdge. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="/"><span className="hover:text-primary transition-colors cursor-pointer interactive">Privacy Policy</span></Link>
            <Link href="/"><span className="hover:text-primary transition-colors cursor-pointer interactive">Terms of Service</span></Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
