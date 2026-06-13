import { useEffect, useRef } from 'react';
import { ArrowRight, Play } from 'lucide-react';

const avatars = [
  '/assets/avatar-1.jpg',
  '/assets/avatar-2.jpg',
  '/assets/avatar-3.jpg',
  '/assets/avatar-4.jpg',
  '/assets/avatar-5.jpg',
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const elements = sectionRef.current?.querySelectorAll('.hero-animate');
    elements?.forEach((el) => {
      const htmlEl = el as HTMLElement;
      htmlEl.style.opacity = '0';
      htmlEl.style.transform = 'translateY(20px)';
    });

    const timers: ReturnType<typeof setTimeout>[] = [];
    elements?.forEach((el, i) => {
      const delay = i * 100;
      const timer = setTimeout(() => {
        const htmlEl = el as HTMLElement;
        htmlEl.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        htmlEl.style.opacity = '1';
        htmlEl.style.transform = 'translateY(0)';
      }, delay);
      timers.push(timer);
    });

    return () => timers.forEach(clearTimeout);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section ref={sectionRef} className="relative pt-[160px] pb-[100px] overflow-hidden bg-white">
      <div className="container-main">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <div className="order-2 lg:order-1">
            {/* Label */}
            <div className="hero-animate section-label">GROWTHCODE STUDIO</div>

            {/* Heading */}
            <h1 className="hero-animate text-[36px] sm:text-[48px] lg:text-[64px] xl:text-[76px] font-semibold leading-[1.15] text-[#0C1523]">
              We Help Businesses Grow Faster, Market Smarter, and{' '}
              <span className="animate-shimmer">Scale Beyond Limits</span>
            </h1>

            {/* Description */}
            <p className="hero-animate mt-6 text-base lg:text-lg text-[rgba(12,21,35,0.8)] max-w-[480px] leading-relaxed">
              We craft data-driven marketing strategies and high-performing digital experiences
              that turn clicks into customers and brands into market leaders.
            </p>

            {/* CTA Buttons */}
            <div className="hero-animate flex flex-wrap gap-4 mt-8">
              <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="btn-primary">
                Get Free Consultation
                <ArrowRight size={16} />
              </a>
              <a href="#services" onClick={(e) => handleNavClick(e, '#services')} className="btn-secondary">
                <Play size={16} />
                View Our Work
              </a>
            </div>

            {/* Social Proof */}
            <div className="hero-animate flex items-center gap-4 mt-10">
              <div className="flex -space-x-2">
                {avatars.map((avatar, i) => (
                  <img
                    key={i}
                    src={avatar}
                    alt={`Client ${i + 1}`}
                    className="w-9 h-9 rounded-full border-2 border-white object-cover"
                  />
                ))}
              </div>
              <span className="text-sm font-medium text-[#3C4153]">
                500+ Happy Clients
              </span>
            </div>
          </div>

          {/* Right Column */}
          <div className="order-1 lg:order-2 relative flex justify-center lg:justify-end">
            {/* Decorative large circle */}
            <div
              className="absolute -bottom-10 -left-10 lg:-left-20 w-[280px] h-[280px] lg:w-[400px] lg:h-[400px] rounded-full opacity-20 animate-pulse-circle"
              style={{
                background: 'linear-gradient(155deg, #7C5CFC 0%, #FFCFA2 100%)',
                zIndex: 0,
              }}
            />
            {/* Decorative small circle */}
            <div
              className="absolute -top-5 -right-5 lg:-right-10 w-[100px] h-[100px] lg:w-[120px] lg:h-[120px] rounded-full opacity-20 animate-pulse-circle"
              style={{
                background: 'linear-gradient(310deg, #7C5CFC 0%, #FFCFA2 100%)',
                zIndex: 0,
                animationDelay: '2s',
              }}
            />

            {/* Hero Image */}
            <div className="hero-animate relative z-10" style={{ transitionDelay: '200ms' }}>
              <img
                src="/assets/hero-main.jpg"
                alt="Digital Marketing Dashboard"
                className="rounded-xl shadow-[0px_20px_60px_rgba(0,0,0,0.1)] max-w-full lg:max-w-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
