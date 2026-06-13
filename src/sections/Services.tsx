import {
  Share2,
  Layout,
  Search,
  MousePointerClick,
  FileText,
  Compass,
  Mail,
  BarChart3,
} from 'lucide-react';

const tier1Services = [
  {
    icon: Share2,
    title: 'Social Media Management',
    description:
      'We create and manage engaging content across all major platforms to build your audience and drive meaningful interactions.',
  },
  {
    icon: Layout,
    title: 'Website Design',
    description:
      'Beautiful, conversion-focused websites that turn visitors into customers with stunning visuals and seamless user experiences.',
  },
];

const tier2Services = [
  {
    icon: Search,
    title: 'SEO Optimization',
    description:
      'Rank higher, get found faster, and drive organic traffic with expert SEO strategies.',
  },
  {
    icon: MousePointerClick,
    title: 'PPC Advertising',
    description:
      'High-ROI ad campaigns on Google, Meta, and LinkedIn that maximize every dollar spent.',
  },
  {
    icon: FileText,
    title: 'Content Marketing',
    description:
      'Engaging blogs, videos, and graphics that inform, entertain, and convert your audience.',
  },
  {
    icon: Compass,
    title: 'Brand Strategy',
    description:
      'Build a brand identity that stands out and resonates with your target audience.',
  },
  {
    icon: Mail,
    title: 'Email Marketing',
    description:
      'Personalized email campaigns that nurture leads and boost customer retention.',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Reporting',
    description:
      'Data-driven insights and clear reports to track performance and optimize results.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-[100px] lg:py-[140px] bg-white">
      <div className="container-main">
        {/* Section Header */}
        <div className="text-center reveal">
          <div className="section-label">OUR SERVICES</div>
          <h2 className="section-heading">Solutions Built to Grow Your Brand</h2>
        </div>

        {/* Tier 1 - Large Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">
          {tier1Services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className={`service-card p-8 lg:p-10 reveal stagger-${i + 1}`}
              >
                <div className="w-12 h-12 flex items-center justify-center text-[#7C5CFC] mb-5">
                  <Icon size={40} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl lg:text-2xl font-semibold text-[#0C1523]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm text-[#3C4153] leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Tier 2 - Compact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {tier2Services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className={`service-card reveal stagger-${i + 1}`}
              >
                <div className="w-12 h-12 flex items-center justify-center text-[#7C5CFC] mb-5">
                  <Icon size={36} strokeWidth={1.5} />
                </div>
                <h3 className="text-lg lg:text-xl font-semibold text-[#0C1523]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm text-[#3C4153] leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
