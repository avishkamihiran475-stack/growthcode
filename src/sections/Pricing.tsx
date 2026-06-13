import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: '$999',
    period: '/mo',
    description: 'Perfect for small businesses just starting their digital journey.',
    featured: false,
    features: [
      'Social Media Management (2 platforms)',
      'Basic SEO Optimization',
      'Monthly Performance Report',
      'Email Support',
      '1 Blog Post per Week',
    ],
    cta: 'Get Started',
  },
  {
    name: 'Growth',
    price: '$2,499',
    period: '/mo',
    description: 'Our most popular plan for growing businesses ready to scale.',
    featured: true,
    features: [
      'Everything in Starter, plus:',
      'Social Media Management (4 platforms)',
      'Advanced SEO & Content Strategy',
      'PPC Campaign Management',
      'Bi-weekly Strategy Calls',
      '4 Blog Posts per Week',
      'A/B Testing & Optimization',
    ],
    cta: 'Get Started',
  },
  {
    name: 'Premium',
    price: '$4,999',
    period: '/mo',
    description: 'Comprehensive digital marketing for established brands.',
    featured: false,
    features: [
      'Everything in Growth, plus:',
      'Full Social Media Management (all platforms)',
      'Dedicated Account Manager',
      'Custom Website Updates',
      'Video Content Production',
      'Influencer Outreach',
      'Weekly Strategy Calls',
      'Priority Support',
    ],
    cta: 'Contact Us',
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-[100px] lg:py-[140px] bg-white">
      <div className="container-main">
        {/* Section Header */}
        <div className="text-center reveal">
          <div className="section-label">PRICING</div>
          <h2 className="section-heading">Choose Your Growth Plan</h2>
          <p className="mt-4 text-lg text-[rgba(12,21,35,0.8)]">
            Transparent pricing designed to scale with your business.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 items-start">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`${
                plan.featured ? 'pricing-card-featured' : 'pricing-card'
              } reveal stagger-${i + 1}`}
            >
              {/* Popular Badge */}
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="gradient-bg text-white text-sm font-semibold px-4 py-2 rounded-full whitespace-nowrap">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center">
                <h3 className="text-xl font-semibold text-[#0C1523]">{plan.name}</h3>
                <div className="mt-4 flex items-baseline justify-center">
                  <span className="text-[40px] font-bold text-[#0C1523]">{plan.price}</span>
                  <span className="text-lg text-[#8A8A8A]">{plan.period}</span>
                </div>
                <p className="mt-3 text-sm text-[#3C4153]">{plan.description}</p>
              </div>

              {/* Divider */}
              <div className="my-6 border-t border-[#D8E1E8]" />

              {/* Features */}
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[rgba(124,92,252,0.1)] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={12} className="text-[#7C5CFC]" />
                    </div>
                    <span className="text-sm text-[#3C4153]">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`btn-primary w-full mt-8 ${
                  plan.featured ? '' : 'opacity-90 hover:opacity-100'
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
