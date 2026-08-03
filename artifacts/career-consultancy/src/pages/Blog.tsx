import { useEffect } from 'react';
import { PageTransition } from '@/components/layout/PageTransition';
import { Search, Calendar, User, ArrowRight } from 'lucide-react';
import { Link } from 'wouter';

const categories = ['All', 'Interview Tips', 'Resume Building', 'Career Growth', 'Industry Trends', 'Salary Negotiation'];

const featuredPost = {
  title: "How to Ace the System Design Interview at FAANG Companies",
  excerpt: "A comprehensive guide to structuring your thoughts and communicating scalable solutions effectively during high-pressure technical interviews.",
  author: "Rahul Sharma",
  date: "Oct 24, 2023",
  category: "Interview Tips",
  image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
};

const recentPosts = [
  {
    title: "10 Resume Mistakes That Are Costing You Interviews",
    excerpt: "Avoid these common pitfalls to ensure your resume passes the ATS and catches the recruiter's eye.",
    author: "Priya Patel",
    date: "Oct 18, 2023",
    category: "Resume Building",
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Navigating a Career Switch into UI/UX Design",
    excerpt: "Transitioning to design? Here's how to build a portfolio and narrative that proves your value.",
    author: "Sneha Reddy",
    date: "Oct 12, 2023",
    category: "Career Growth",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "The Ultimate Guide to Salary Negotiation",
    excerpt: "Scripts, strategies, and psychology to help you get the compensation you actually deserve.",
    author: "Vikram Singh",
    date: "Oct 05, 2023",
    category: "Salary Negotiation",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "AI and the Future of Software Development",
    excerpt: "How generative AI is changing the landscape of programming and what skills you need to stay relevant.",
    author: "Amit Kumar",
    date: "Sep 28, 2023",
    category: "Industry Trends",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  }
];

export default function Blog() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <PageTransition>
      <div className="pt-32 pb-24 bg-[#F7F9FC] min-h-screen">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-5xl sm:text-6xl font-display font-bold text-foreground mb-6">
              Career <span className="text-gradient">Insights</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Expert advice, industry trends, and practical tips to accelerate your career growth.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Main Content */}
            <div className="lg:w-2/3 space-y-12">
              {/* Featured Post */}
              <div className="group interactive cursor-pointer">
                <div className="relative overflow-hidden rounded-3xl aspect-[16/9] mb-6">
                  <img 
                    src={featuredPost.image} 
                    alt={featuredPost.title} 
                    className="object-cover w-full h-full transform transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold text-primary tracking-wider uppercase">
                    {featuredPost.category}
                  </div>
                </div>
                <h2 className="text-3xl font-display font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                  {featuredPost.title}
                </h2>
                <p className="text-muted-foreground text-lg mb-6 line-clamp-2">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2"><User className="w-4 h-4" /> {featuredPost.author}</div>
                  <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {featuredPost.date}</div>
                </div>
              </div>

              <div className="h-px w-full bg-border/10" />

              {/* Recent Posts Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {recentPosts.map((post, idx) => (
                  <div key={idx} className="group interactive cursor-pointer flex flex-col h-full">
                    <div className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-4">
                      <img 
                        src={post.image} 
                        alt={post.title} 
                        className="object-cover w-full h-full transform transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-primary tracking-wider uppercase">
                        {post.category}
                      </div>
                    </div>
                    <h3 className="text-xl font-display font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2 flex-grow">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mt-auto">
                      <div className="flex items-center gap-1.5"><User className="w-3.5 h-3.5" /> {post.author}</div>
                      <div className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {post.date}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              <div className="flex justify-center gap-2 pt-8">
                <button className="w-10 h-10 rounded-full border border-border/20 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white hover:border-primary transition-colors interactive">1</button>
                <button className="w-10 h-10 rounded-full border border-border/20 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white hover:border-primary transition-colors interactive">2</button>
                <button className="w-10 h-10 rounded-full border border-border/20 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white hover:border-primary transition-colors interactive">3</button>
                <span className="w-10 h-10 flex items-center justify-center text-muted-foreground">...</span>
                <button className="w-10 h-10 rounded-full border border-border/20 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white hover:border-primary transition-colors interactive"><ArrowRight className="w-4 h-4" /></button>
              </div>

            </div>

            {/* Sidebar */}
            <div className="lg:w-1/3 space-y-10">
              
              {/* Search */}
              <div className="glass-card p-6 rounded-3xl border border-border/10">
                <h3 className="font-display font-bold text-lg mb-4">Search</h3>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input 
                    type="text" 
                    placeholder="Search articles..." 
                    className="w-full bg-white border border-border/10 rounded-full py-3 pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 interactive"
                  />
                </div>
              </div>

              {/* Categories */}
              <div className="glass-card p-6 rounded-3xl border border-border/10">
                <h3 className="font-display font-bold text-lg mb-4">Categories</h3>
                <ul className="space-y-2">
                  {categories.map((cat, idx) => (
                    <li key={idx}>
                      <button className={`w-full text-left px-4 py-2 rounded-xl text-sm transition-colors interactive ${idx === 0 ? 'bg-primary text-white font-medium' : 'text-muted-foreground hover:bg-primary/5 hover:text-primary'}`}>
                        {cat}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Newsletter Widget */}
              <div className="bg-gradient-premium p-6 rounded-3xl text-white text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-[30px] -translate-y-1/2 translate-x-1/2" />
                <h3 className="font-display font-bold text-xl mb-2 relative z-10">Never miss an update</h3>
                <p className="text-white/80 text-sm mb-6 relative z-10">Get the latest career advice directly to your inbox.</p>
                <input 
                  type="email" 
                  placeholder="Email address" 
                  className="w-full bg-white/20 border border-white/20 text-white placeholder:text-white/60 rounded-full py-2.5 px-4 text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-white/50 interactive relative z-10"
                />
                <button className="w-full bg-white text-primary rounded-full py-2.5 text-sm font-bold hover:bg-gray-50 transition-colors interactive relative z-10">
                  Subscribe
                </button>
              </div>

            </div>

          </div>
        </div>
      </div>
    </PageTransition>
  );
}
