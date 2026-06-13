import { useState } from 'react';
import { ArrowRight, Facebook, Linkedin, Twitter, Instagram } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

const serviceLinks = [
  'Social Media Management',
  'Website Design',
  'SEO Optimization',
  'PPC Advertising',
  'Content Marketing',
  'Brand Strategy',
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="contact" className="relative bg-[#F6F6F7] pt-20 pb-10 overflow-hidden">
      {/* Decorative Circle */}
      <div
        className="absolute -bottom-20 -right-20 w-[300px] h-[300px] rounded-full opacity-20 pointer-events-none"
        style={{
          background: 'linear-gradient(310deg, #7C5CFC 0%, #FFCFA2 100%)',
          zIndex: 0,
        }}
      />

      <div className="container-main relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Column 1 - Logo & Description */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#" onClick={(e) => handleNavClick(e, '#')}>
              <img
                src="/assets/logo.jpg"
                alt="GrowthCode Studio"
                className="h-[40px] w-auto object-contain"
              />
            </a>
            <p className="mt-5 text-sm text-[#3C4153] leading-relaxed max-w-[280px]">
              We help businesses grow through strategic digital marketing, stunning web
              design, and data-driven campaigns that deliver real results.
            </p>
            <div className="flex items-center gap-4 mt-6">
              {[Facebook, Linkedin, Twitter, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="text-[#8A8A8A] hover:text-[#7C5CFC] transition-colors duration-300"
                  aria-label="Social media link"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h4 className="text-base font-semibold text-[#0C1523] mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-sm text-[#3C4153] hover:text-[#7C5CFC] transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Services */}
          <div>
            <h4 className="text-base font-semibold text-[#0C1523] mb-5">Services</h4>
            <ul className="space-y-3">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    onClick={(e) => handleNavClick(e, '#services')}
                    className="text-sm text-[#3C4153] hover:text-[#7C5CFC] transition-colors duration-300"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Newsletter */}
          <div>
            <h4 className="text-base font-semibold text-[#0C1523] mb-5">Stay Updated</h4>
            <p className="text-sm text-[#3C4153] mb-4">
              Subscribe to our newsletter for the latest marketing insights and tips.
            </p>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 text-sm bg-white border border-[#E7EAEE] rounded-lg focus:border-[#7C5CFC] focus:outline-none transition-colors duration-300"
              />
              <button type="submit" className="btn-primary w-full text-sm py-3">
                Subscribe
                <ArrowRight size={14} />
              </button>
            </form>
            {subscribed && (
              <p className="mt-2 text-sm text-green-600">Thanks for subscribing!</p>
            )}
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="mt-16 pt-6 border-t border-[#E7EAEE] text-center">
          <p className="text-sm text-[#747474]">
            &copy; 2025 GrowthCode Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
