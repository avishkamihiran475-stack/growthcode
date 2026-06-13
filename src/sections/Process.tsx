const steps = [
  {
    number: '01',
    title: 'Discovery',
    description:
      'We start by understanding your business, goals, target audience, and competitive landscape. This deep dive helps us identify opportunities and create a tailored strategy.',
    tags: ['Brand Strategy', 'Market Research', 'Competitor Analysis'],
    image: '/assets/process-discovery.jpg',
    imageLeft: true,
  },
  {
    number: '02',
    title: 'Strategy',
    description:
      'Based on our findings, we craft a comprehensive digital marketing plan with clear objectives, timelines, and KPIs to ensure everyone is aligned and working toward the same goals.',
    tags: ['SEO', 'Content Planning', 'Channel Selection'],
    image: '/assets/process-strategy.jpg',
    imageLeft: false,
  },
  {
    number: '03',
    title: 'Execution',
    description:
      'Our team brings the strategy to life with expert execution across all chosen channels. From content creation to ad management, we handle everything with precision and care.',
    tags: ['Social Media', 'PPC Ads', 'Content Creation'],
    image: '/assets/process-execution.jpg',
    imageLeft: true,
  },
  {
    number: '04',
    title: 'Optimization',
    description:
      'We continuously monitor, analyze, and optimize your campaigns for better performance. Regular reporting keeps you informed, and data-driven adjustments ensure ongoing improvement.',
    tags: ['Analytics', 'A/B Testing', 'Reporting'],
    image: '/assets/process-optimization.jpg',
    imageLeft: false,
  },
];

export default function Process() {
  return (
    <section className="py-[100px] lg:py-[140px] bg-white">
      <div className="container-main">
        {/* Section Header */}
        <div className="text-center reveal">
          <div className="section-label">OUR PROCESS</div>
          <h2 className="section-heading">How We Work</h2>
          <p className="mt-4 text-lg text-[rgba(12,21,35,0.8)]">
            A proven 4-step process that delivers consistent, measurable results.
          </p>
        </div>

        {/* Steps */}
        <div className="flex flex-col gap-20 mt-20">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center reveal stagger-${i + 1}`}
            >
              {/* Image */}
              <div className={step.imageLeft ? 'order-1' : 'order-1 lg:order-2'}>
                <img
                  src={step.image}
                  alt={step.title}
                  className="rounded-xl shadow-[0px_8px_32px_rgba(0,0,0,0.08)] w-full object-cover aspect-[3/2]"
                />
              </div>

              {/* Content */}
              <div className={step.imageLeft ? 'order-2' : 'order-2 lg:order-1'}>
                <div className="process-number mb-6">{step.number}</div>
                <h3 className="text-2xl lg:text-[32px] font-semibold text-[#0C1523]">
                  {step.title}
                </h3>
                <p className="mt-4 text-base text-[#3C4153] leading-relaxed">
                  {step.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-6">
                  {step.tags.map((tag) => (
                    <span key={tag} className="service-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
