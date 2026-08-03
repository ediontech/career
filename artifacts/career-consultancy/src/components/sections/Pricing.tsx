import { useState } from 'react';
import { Link } from 'wouter';
import { Check } from 'lucide-react';
import { Switch } from '@/components/ui/switch';

const plans = [
  {
    name: 'Starter',
    priceMonth: 2999,
    priceYear: 24990,
    desc: 'Perfect for freshers looking to build a strong foundation.',
    features: [
      'Resume Optimization',
      'LinkedIn Branding',
      '1 Mock Interview',
      'Job Board Access',
      'Email Support'
    ],
    popular: false,
    color: 'text-secondary',
    bg: 'bg-secondary'
  },
  {
    name: 'Professional',
    priceMonth: 9999,
    priceYear: 89990,
    desc: 'Comprehensive guidance for professionals seeking a switch.',
    features: [
      'Everything in Starter',
      'ATS Friendly Resume',
      '3 Mock Interviews',
      'Dedicated Mentor',
      'Salary Negotiation Tips',
      'Priority Support'
    ],
    popular: true,
    color: 'text-primary',
    bg: 'bg-primary'
  },
  {
    name: 'Career Elite',
    priceMonth: 19999,
    priceYear: 179990,
    desc: 'End-to-end premium support with guaranteed interview calls.',
    features: [
      'Everything in Professional',
      'Unlimited Mock Interviews',
      'Direct HR Referrals',
      '1-on-1 Salary Negotiation',
      'Lifetime Career Support',
      'Portfolio Building'
    ],
    popular: false,
    color: 'text-accent',
    bg: 'bg-accent'
  }
];

export function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section className="py-24 sm:py-32 bg-[#F7F9FC] relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="pill-badge">Pricing</div>
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-foreground mb-6">
            Invest in Your <span className="text-gradient">Future</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-10">
            Transparent pricing with no hidden fees. Choose the plan that best fits your career stage.
          </p>

          <div className="flex items-center justify-center gap-4">
            <span className={`text-sm font-medium ${!isYearly ? 'text-foreground' : 'text-muted-foreground'}`}>Monthly</span>
            <Switch
              checked={isYearly}
              onCheckedChange={setIsYearly}
              className="data-[state=checked]:bg-primary"
            />
            <span className={`text-sm font-medium ${isYearly ? 'text-foreground' : 'text-muted-foreground'} flex items-center gap-2`}>
              Yearly <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-xs">-20%</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto items-center">
          {plans.map((plan, idx) => (
            <div 
              key={idx} 
              className={`relative glass-card rounded-3xl p-8 transition-all duration-500 hover:-translate-y-2 interactive
                ${plan.popular ? 'border-2 border-primary shadow-xl shadow-primary/20 md:-mt-8' : 'border border-border/10'}
              `}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-premium text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-md z-10">
                  Most Popular
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-xl font-display font-bold text-foreground mb-2">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-6 h-10">{plan.desc}</p>
                <div className="flex justify-center items-baseline gap-1">
                  <span className="text-4xl font-display font-bold text-foreground">
                    ₹{isYearly ? plan.priceYear.toLocaleString() : plan.priceMonth.toLocaleString()}
                  </span>
                  <span className="text-muted-foreground text-sm">/{isYearly ? 'year' : 'month'}</span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                {plan.features.map((feature, fIdx) => (
                  <div key={fIdx} className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center ${plan.bg} bg-opacity-10`}>
                      <Check className={`w-3 h-3 ${plan.color}`} />
                    </div>
                    <span className="text-sm text-muted-foreground font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <Link href="/contact" className="block w-full">
                <button className={`w-full py-3 rounded-full font-medium transition-all interactive
                  ${plan.popular 
                    ? 'bg-gradient-premium text-white shadow-md hover:shadow-lg hover:scale-105 active:scale-95' 
                    : 'bg-white border border-border/10 text-foreground hover:bg-gray-50 hover:scale-105 active:scale-95'}
                `}>
                  Get Started
                </button>
              </Link>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
