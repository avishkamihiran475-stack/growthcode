import { ArrowRight } from 'lucide-react';

const cards = [
  {
    title: 'Results Driven',
    description:
      'We focus on what matters — ROI. Every strategy is backed by data and designed to deliver measurable results for your business.',
    gradient: 'linear-gradient(130deg, #FFF3EE 0%, #FFE9E0 50%, #E7E6FF 100%)',
  },
  {
    title: 'Customized Strategies',
    description:
      'No cookie-cutter solutions. We tailor every campaign to your unique goals, industry, and target audience for maximum impact.',
    gradient: 'linear-gradient(130deg, #F6F5FF 0%, #FFEDE4 100%)',
  },
  {
    title: 'Transparency',
    description:
      'Clear communication and detailed reporting keep you informed every step of the way. You\'ll always know what we\'re doing and why.',
    gradient: 'linear-gradient(130deg, #FAFAFF 0%, #FFFAF8 100%)',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-[100px] lg:py-[140px] bg-white">
      <div className="container-main">
        {/* Section Header */}
        <div className="text-center reveal">
          <div className="section-label">WHY CHOOSE US</div>
          <h2 className="section-heading">What Makes Us Different</h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          {cards.map((card, i) => (
            <div
              key={card.title}
              className={`why-card reveal stagger-${i + 1}`}
              style={{ background: card.gradient }}
            >
              <h3 className="text-2xl lg:text-[28px] font-semibold text-[#0C1523]">
                {card.title}
              </h3>
              <p className="mt-4 text-base text-[rgba(12,21,35,0.8)] leading-relaxed">
                {card.description}
              </p>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 mt-6 text-base font-medium text-[#7C5CFC] hover:gap-3 transition-all duration-300"
              >
                Learn More
                <ArrowRight size={16} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
