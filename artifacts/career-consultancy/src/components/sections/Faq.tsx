import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  { q: "How long does the training program last?", a: "Depending on the chosen program, our training lasts between 4 to 12 weeks. Placement assistance begins immediately after completion." },
  { q: "Do you guarantee placement?", a: "While we do not provide 100% job guarantees (beware of those who do), we boast a 96% success rate and will work with you until you are placed." },
  { q: "Are the mentors industry professionals?", a: "Yes, all our mentors are working professionals from top-tier companies like Amazon, Google, Microsoft, and leading startups." },
  { q: "Can I upgrade my plan later?", a: "Absolutely. You can upgrade from Starter to Professional or Elite at any time by paying the pro-rated difference." },
  { q: "Is the training online or offline?", a: "All our sessions are conducted online via live interactive video classes to accommodate learners globally." },
  { q: "Do you provide recorded sessions?", a: "Yes, all live sessions are recorded and made available in your student dashboard for lifetime access." },
  { q: "What if I miss a mock interview?", a: "You can reschedule mock interviews up to 24 hours in advance without any penalty." },
  { q: "Do you help with salary negotiation?", a: "Yes, salary negotiation is a core part of our Professional and Elite plans. We guide you on exactly what to say to secure the best package." },
];

export function Faq() {
  return (
    <section className="py-24 sm:py-32 bg-white relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <div className="pill-badge">FAQ</div>
            <h2 className="text-4xl sm:text-5xl font-display font-bold text-foreground mb-6 leading-tight">
              Got Questions? <br/>
              <span className="text-gradient">We've Got Answers</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Everything you need to know about our programs, pricing, and placement process.
            </p>
            <div className="p-8 glass-card bg-[#F7F9FC] rounded-3xl border border-border/10 text-center">
              <h4 className="font-bold text-lg mb-2">Still have questions?</h4>
              <p className="text-muted-foreground text-sm mb-4">We're happy to help. Chat with our team.</p>
              <button className="px-6 py-2 bg-white border border-border/10 rounded-full text-sm font-medium hover:bg-gray-50 interactive">
                Contact Support
              </button>
            </div>
          </div>

          <div className="glass-card p-2 sm:p-6 rounded-3xl bg-white/50 border border-border/5">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, idx) => (
                <AccordionItem key={idx} value={`item-${idx}`} className="border-b-border/10 px-4">
                  <AccordionTrigger className="text-left font-display font-semibold text-lg hover:no-underline hover:text-primary transition-colors interactive py-6">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed text-base pb-6">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>

      </div>
    </section>
  );
}
