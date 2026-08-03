import { useState } from 'react';
import { Send } from 'lucide-react';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setEmail('');
    }, 3000);
  };

  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="relative rounded-[3rem] overflow-hidden bg-gradient-premium p-10 sm:p-20 text-center">
          {/* Floating Shapes */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-[50px] -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-black/10 rounded-full blur-[50px] translate-x-1/2 translate-y-1/2" />
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl sm:text-5xl font-display font-bold text-white mb-6">
              Stay Ahead In Your Career Journey
            </h2>
            <p className="text-white/80 text-lg mb-10">
              Get weekly insights, resume tips, and exclusive job opportunities delivered straight to your inbox. No spam, ever.
            </p>

            <form onSubmit={handleSubmit} className="relative flex items-center max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder:text-white/50 rounded-full py-4 pl-6 pr-16 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all interactive"
                required
              />
              <button
                type="submit"
                disabled={submitted}
                className="absolute right-2 w-12 h-12 bg-white text-primary rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors interactive shadow-lg disabled:opacity-50"
              >
                {submitted ? (
                  <span className="text-emerald-500 font-bold text-xl">✓</span>
                ) : (
                  <Send className="w-5 h-5 ml-1" />
                )}
              </button>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
}
