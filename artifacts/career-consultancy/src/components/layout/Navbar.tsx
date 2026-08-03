import { useEffect, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Pricing', path: '/pricing' },
  { name: 'FAQ', path: '/faq' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-4' : 'py-6'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`mx-auto max-w-7xl glass rounded-2xl flex items-center justify-between px-6 py-3 transition-all duration-300 ${scrolled ? 'shadow-md border-border/10' : 'border-transparent bg-white/20'}`}>
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group interactive">
            <div className="w-8 h-8 rounded-lg bg-gradient-premium rotate-45 flex items-center justify-center transition-transform group-hover:rotate-90">
              <div className="w-3 h-3 bg-white rounded-full -rotate-45" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-foreground ml-1">CareerEdge</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = location === link.path;
              return (
                <Link key={link.name} href={link.path}>
                  <div className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors hover:text-primary interactive ${isActive ? 'text-primary' : 'text-subtext'}`}>
                    {link.name}
                    {isActive && (
                      <motion.div
                        layoutId="nav-pill"
                        className="absolute inset-0 bg-primary/10 rounded-full -z-10"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                  </div>
                </Link>
              );
            })}
          </nav>

          {/* CTA */}
          <div className="hidden md:block">
            <Link href="/contact" className="relative inline-flex items-center justify-center px-6 py-2.5 text-sm font-medium text-white transition-transform hover:scale-105 active:scale-95 bg-gradient-premium rounded-full shadow-lg shadow-primary/20 interactive overflow-hidden group">
              <span className="relative z-10">Start Your Journey</span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0" />
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 text-foreground interactive"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass absolute top-full left-4 right-4 mt-2 rounded-2xl overflow-hidden shadow-lg"
          >
            <div className="p-4 flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link key={link.name} href={link.path}>
                  <div 
                    className="block px-4 py-3 text-base font-medium rounded-xl hover:bg-primary/5 text-foreground interactive"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </div>
                </Link>
              ))}
              <div className="h-px bg-border my-2" />
              <Link href="/contact">
                <div 
                  className="block text-center px-4 py-3 bg-gradient-premium text-white font-medium rounded-xl interactive"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Start Your Journey
                </div>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
