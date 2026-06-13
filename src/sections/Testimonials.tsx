import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote:
      'GrowthCode Studio completely transformed our digital presence. Within three months, our website traffic increased by 340% and our lead generation doubled. Their team is responsive, creative, and truly understands what it takes to grow a business online.',
    name: 'Sarah Mitchell',
    position: 'CEO, TechVenture Inc.',
    initials: 'TV',
    color: '#3B82F6',
  },
  {
    quote:
      'Working with GrowthCode has been a game-changer for our e-commerce brand. Their social media campaigns consistently deliver a 5x return on ad spend, and their content strategy has built us a loyal community of over 50,000 followers.',
    name: 'David Chen',
    position: 'Founder, Lifestyle Brands Co.',
    initials: 'LB',
    color: '#EC4899',
  },
  {
    quote:
      "The team at GrowthCode doesn't just execute — they think strategically. They identified opportunities we hadn't considered and built a comprehensive marketing funnel that increased our conversion rate by 180%.",
    name: 'Emily Rodriguez',
    position: 'Marketing Director, InnovateSoft',
    initials: 'IS',
    color: '#10B981',
  },
  {
    quote:
      'From website redesign to ongoing SEO and PPC management, GrowthCode handles everything with professionalism and expertise. Our organic search traffic has grown 250% since we started working with them.',
    name: 'Michael Foster',
    position: 'COO, Summit Realty Group',
    initials: 'SR',
    color: '#F59E0B',
  },
];

function CompanyLogo({ initials, color }: { initials: string; color: string }) {
  return (
    <div
      className="testimonial-logo w-16 h-16 rounded-lg flex items-center justify-center text-white font-bold text-lg"
      style={{ backgroundColor: color }}
    >
      {initials}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="portfolio" className="py-[100px] lg:py-[140px] bg-white">
      <div className="container-main">
        {/* Section Header */}
        <div className="text-center reveal">
          <div className="section-label">TESTIMONIALS</div>
          <h2 className="section-heading">What Our Clients Say</h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">
          {testimonials.map((testimonial, i) => (
            <div
              key={testimonial.name}
              className={`testimonial-card reveal stagger-${i + 1} group`}
            >
              <Quote size={24} className="text-[#7C5CFC] mb-4" />
              <p className="text-base lg:text-lg text-[#0C1523] leading-relaxed">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div className="flex items-center justify-between mt-6 pt-6 border-t border-[#E7EAEE]">
                <div>
                  <div className="text-base font-semibold text-[#0C1523]">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-[#8A8A8A]">{testimonial.position}</div>
                </div>
                <CompanyLogo
                  initials={testimonial.initials}
                  color={testimonial.color}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
