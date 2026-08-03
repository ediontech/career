import { useEffect, useState } from 'react';
import { PageTransition } from '@/components/layout/PageTransition';
import { MapPin, Phone, Mail, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', course: '', message: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Message Sent!",
        description: "We'll get back to you within 24 hours.",
      });
      setFormData({ name: '', email: '', phone: '', course: '', message: '' });
    }, 1500);
  };

  return (
    <PageTransition>
      <div className="pt-32 pb-24 bg-[#F7F9FC] min-h-screen">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          
          <div className="text-center mb-16">
            <h1 className="text-5xl sm:text-6xl font-display font-bold text-foreground mb-6">
              Let's <span className="text-gradient">Connect</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Ready to accelerate your career? Drop us a line and our experts will reach out to you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-[3rem] shadow-xl shadow-border/5 overflow-hidden border border-border/10">
            
            {/* Left Info Section */}
            <div className="p-8 sm:p-12 bg-gradient-premium text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-black/10 rounded-full blur-[60px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />
              
              <div className="relative z-10 h-full flex flex-col">
                <div>
                  <h3 className="text-3xl font-display font-bold mb-4">Contact Information</h3>
                  <p className="text-white/80 mb-12 max-w-sm">
                    Fill up the form and our team will get back to you within 24 hours.
                  </p>
                </div>

                <div className="space-y-8 flex-grow">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-white/60 text-sm mb-1">Call Us</p>
                      <p className="font-medium text-lg">+91 98765 43210</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-white/60 text-sm mb-1">Email Us</p>
                      <p className="font-medium text-lg">hello@careeredge.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-white/60 text-sm mb-1">Visit Us</p>
                      <p className="font-medium text-lg max-w-[200px]">123 Tech Park, Silicon Valley, Bengaluru, 560100</p>
                    </div>
                  </div>
                </div>

                {/* Simplified Map representation */}
                <div className="mt-12 h-40 bg-white/20 rounded-2xl border border-white/20 overflow-hidden flex items-center justify-center">
                  <p className="text-white/80 font-medium">Google Maps Integration</p>
                </div>
              </div>
            </div>

            {/* Right Form Section */}
            <div className="p-8 sm:p-12">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground ml-1">Full Name</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-[#F7F9FC] border border-border/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all interactive"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground ml-1">Email Address</label>
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-[#F7F9FC] border border-border/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all interactive"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground ml-1">Phone Number</label>
                    <input 
                      type="tel" 
                      required
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-[#F7F9FC] border border-border/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all interactive"
                      placeholder="+91 90000 00000"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground ml-1">Interested Course</label>
                    <select 
                      value={formData.course}
                      onChange={e => setFormData({...formData, course: e.target.value})}
                      className="w-full bg-[#F7F9FC] border border-border/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all interactive appearance-none"
                    >
                      <option value="" disabled>Select a course</option>
                      <option value="software">Software Development</option>
                      <option value="data">Data Analytics</option>
                      <option value="design">UI/UX Design</option>
                      <option value="consulting">Career Consulting Only</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground ml-1">Your Message</label>
                  <textarea 
                    rows={4}
                    required
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                    className="w-full bg-[#F7F9FC] border border-border/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all interactive resize-none"
                    placeholder="Tell us about your career goals..."
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl py-4 font-medium transition-all interactive flex items-center justify-center gap-2 group disabled:opacity-70"
                >
                  {loading ? (
                    <span className="animate-pulse">Sending...</span>
                  ) : (
                    <>
                      Send Message
                      <Send className="w-4 h-4 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            </div>
            
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
