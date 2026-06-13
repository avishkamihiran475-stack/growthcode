import { ArrowRight } from 'lucide-react';

export default function About() {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="py-[100px] lg:py-[140px] bg-white">
      <div className="container-main">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column */}
          <div className="reveal">
            <div className="section-label">ABOUT US</div>
            <h2 className="section-heading">
              Your Partner in{' '}
              <span className="gradient-text">Digital Growth</span>
            </h2>
            <p className="mt-6 text-base text-[rgba(12,21,35,0.8)] max-w-[480px] leading-relaxed">
              At GrowthCode Studio, we don&apos;t just run campaigns — we engineer growth.
              Our team of strategists, designers, and developers work together to create
              digital experiences that captivate audiences and drive measurable results.
              From brand awareness to lead generation, we handle every aspect of your
              digital presence so you can focus on what you do best — running your business.
            </p>
            <a
              href="#services"
              onClick={(e) => handleNavClick(e, '#services')}
              className="btn-primary mt-8 inline-flex"
            >
              Explore Our Services
              <ArrowRight size={16} />
            </a>
          </div>

          {/* Right Column - Sticky Cards */}
          <div className="relative min-h-[500px] lg:min-h-[700px]">
            {/* Card 1 */}
            <div
              className="sticky top-[80px] lg:top-[100px] z-10 reveal stagger-1"
            >
              <img
                src="/assets/about-1.jpg"
                alt="Creative agency workspace"
                className="rounded-xl shadow-[0px_8px_32px_rgba(0,0,0,0.08)] w-full object-cover aspect-[3/2]"
              />
            </div>

            {/* Card 2 */}
            <div
              className="sticky top-[120px] lg:top-[140px] z-20 mt-[-180px] lg:mt-[-220px] reveal stagger-2"
            >
              <img
                src="/assets/about-2.jpg"
                alt="Marketing analytics on laptop"
                className="rounded-xl shadow-[0px_8px_32px_rgba(0,0,0,0.12)] w-full object-cover aspect-[3/2]"
              />
            </div>

            {/* Card 3 */}
            <div
              className="sticky top-[160px] lg:top-[180px] z-30 mt-[-180px] lg:mt-[-220px] reveal stagger-3"
            >
              <img
                src="/assets/about-3.jpg"
                alt="Team strategy meeting"
                className="rounded-xl shadow-[0px_8px_32px_rgba(0,0,0,0.16)] w-full object-cover aspect-[3/2]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
