import { useState } from 'react';
import { Plus } from 'lucide-react';

const faqs = [
  {
    question: 'How long does it take to see results?',
    answer:
      'Results vary depending on the service and your starting point. Typically, SEO results become noticeable within 3-6 months, while PPC campaigns can generate leads within the first week. We set realistic expectations and provide regular progress updates.',
  },
  {
    question: 'Do you offer custom packages?',
    answer:
      "Absolutely! While we offer structured pricing plans, we understand every business is unique. Contact us and we'll create a tailored proposal based on your specific goals and budget.",
  },
  {
    question: 'What industries do you specialize in?',
    answer:
      'We work with businesses across various industries including technology, e-commerce, healthcare, real estate, professional services, and SaaS. Our strategies are adapted to each industry\'s unique challenges and opportunities.',
  },
  {
    question: 'How do you measure success?',
    answer:
      "We establish clear KPIs at the start of every engagement — whether that's website traffic, lead generation, conversion rates, or ROI. You'll receive detailed monthly reports showing exactly how our work is impacting your business.",
  },
  {
    question: 'Can I change my plan later?',
    answer:
      'Yes, you can upgrade or downgrade your plan at any time with 30 days notice. We recommend starting with a plan that fits your current needs and scaling up as you see results.',
  },
  {
    question: 'Do you require long-term contracts?',
    answer:
      'Our Starter and Growth plans work on a month-to-month basis. The Premium plan requires a minimum 3-month commitment to allow sufficient time for strategy implementation and optimization.',
  },
  {
    question: 'What makes GrowthCode different from other agencies?',
    answer:
      "We combine strategic thinking with creative execution and technical expertise. Our team includes strategists, designers, developers, and data analysts who work together seamlessly. Plus, we're committed to transparency — you'll always know what we're doing and why.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-[100px] lg:py-[140px] bg-white">
      <div className="max-w-[800px] mx-auto px-6">
        {/* Section Header */}
        <div className="text-center reveal">
          <div className="section-label">FAQ</div>
          <h2 className="section-heading">Frequently Asked Questions</h2>
          <p className="mt-4 text-lg text-[rgba(12,21,35,0.8)]">
            Have questions? We have answers.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="flex flex-col gap-4 mt-16">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className={`faq-card reveal stagger-${i + 1}`}
                onClick={() => toggleFaq(i)}
              >
                {/* Question Row */}
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-lg font-medium text-[#0C1523]">{faq.question}</h3>
                  <div
                    className="w-8 h-8 flex items-center justify-center flex-shrink-0 transition-transform duration-500 ease-in-out"
                    style={{
                      transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                    }}
                  >
                    <Plus size={20} className="text-[#7C5CFC]" />
                  </div>
                </div>

                {/* Answer */}
                <div
                  className="overflow-hidden transition-all duration-500 ease-in-out"
                  style={{
                    maxHeight: isOpen ? '500px' : '0px',
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <p className="pt-4 text-base text-[#3C4153] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
