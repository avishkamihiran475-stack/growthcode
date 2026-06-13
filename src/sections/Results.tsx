import { useCountUp } from '@/hooks/useCountUp';

function StatCounter({
  target,
  suffix,
  label,
  delay,
}: {
  target: number;
  suffix: string;
  label: string;
  delay: number;
}) {
  const { count, ref } = useCountUp(target, 3000);

  return (
    <div ref={ref} className="text-center reveal" style={{ transitionDelay: `${delay}ms` }}>
      <div className="text-[48px] lg:text-[64px] xl:text-[72px] font-bold text-[#0C1523] leading-none">
        {count}
        {suffix}
      </div>
      <div className="mt-2 text-base text-[#3C4153]">{label}</div>
    </div>
  );
}

const stats = [
  { target: 500, suffix: '+', label: 'Projects Completed' },
  { target: 98, suffix: '%', label: 'Client Satisfaction' },
  { target: 10, suffix: 'M+', label: 'Leads Generated' },
  { target: 3, suffix: 'X', label: 'Average ROI Increase' },
];

export default function Results() {
  return (
    <section className="py-[80px] lg:py-[100px] bg-[#F4F9FC]">
      <div className="container-main">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {stats.map((stat, i) => (
            <StatCounter
              key={stat.label}
              target={stat.target}
              suffix={stat.suffix}
              label={stat.label}
              delay={i * 200}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
