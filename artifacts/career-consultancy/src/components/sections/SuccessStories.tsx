import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Autoplay } from 'swiper/modules';
import { Star } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';

const stories = [
  {
    name: 'Rahul Sharma',
    role: 'Software Engineer',
    company: 'Infosys',
    salary: '₹14 LPA',
    image: 'https://i.pravatar.cc/150?img=11',
    review: 'CareerEdge completely transformed my approach to interviews. The mock sessions were brutal but exactly what I needed. Landed my dream job within 2 months of completing the program.',
  },
  {
    name: 'Priya Patel',
    role: 'Product Manager',
    company: 'Deloitte',
    salary: '₹18 LPA',
    image: 'https://i.pravatar.cc/150?img=5',
    review: 'The resume optimization alone was worth the investment. My ATS score went from 45 to 92, and my interview call rate skyrocketed. The mentors truly care about your success.',
  },
  {
    name: 'Amit Kumar',
    role: 'Data Analyst',
    company: 'TCS',
    salary: '₹12 LPA',
    image: 'https://i.pravatar.cc/150?img=8',
    review: 'Coming from a non-tech background, I was terrified of switching careers. The training was structured perfectly for beginners. I owe my new career entirely to this team.',
  },
  {
    name: 'Sneha Reddy',
    role: 'UX Designer',
    company: 'IBM',
    salary: '₹16 LPA',
    image: 'https://i.pravatar.cc/150?img=9',
    review: 'The portfolio building guidance was phenomenal. They didn\'t just tell me what was wrong; they sat with me and helped fix every pixel until it was industry-standard.',
  },
  {
    name: 'Vikram Singh',
    role: 'Cloud Architect',
    company: 'Accenture',
    salary: '₹22 LPA',
    image: 'https://i.pravatar.cc/150?img=12',
    review: 'I had the skills but couldn\'t clear the technical rounds. The one-on-one mentorship bridged that gap. The salary negotiation tips alone got me a 30% hike.',
  }
];

export function SuccessStories() {
  return (
    <section className="py-24 sm:py-32 bg-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[400px] bg-gradient-premium opacity-5 blur-[100px] pointer-events-none rounded-full" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="text-center max-w-3xl mx-auto">
          <div className="pill-badge">Success Stories</div>
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-foreground mb-6">
            Don't Just Take Our <span className="text-gradient">Word</span> For It
          </h2>
        </div>
      </div>

      <div className="w-full max-w-7xl mx-auto px-4">
        <Swiper
          effect={'coverflow'}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={'auto'}
          coverflowEffect={{
            rotate: 20,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
          }}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          modules={[EffectCoverflow, Pagination, Autoplay]}
          className="w-full py-10"
        >
          {stories.map((story, idx) => (
            <SwiperSlide key={idx} className="w-[320px] sm:w-[400px] md:w-[450px]">
              <div className="glass-card rounded-3xl p-8 h-full flex flex-col interactive border border-border/10 cursor-grab active:cursor-grabbing">
                
                <div className="flex justify-between items-start mb-6">
                  <div className="flex gap-1">
                    {[1,2,3,4,5].map(star => (
                      <Star key={star} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <div className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full">
                    {story.salary}
                  </div>
                </div>

                <p className="text-foreground text-lg leading-relaxed mb-8 flex-grow">
                  "{story.review}"
                </p>

                <div className="flex items-center gap-4 mt-auto pt-6 border-t border-border/10">
                  <img 
                    src={story.image} 
                    alt={story.name} 
                    className="w-14 h-14 rounded-full object-cover border-2 border-primary/20"
                  />
                  <div>
                    <h4 className="font-bold text-foreground font-display">{story.name}</h4>
                    <p className="text-sm text-muted-foreground">{story.role} at <span className="font-medium text-foreground">{story.company}</span></p>
                  </div>
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
