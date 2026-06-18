import { useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

export default function HeroSection() {
  const decorRef1 = useRef<HTMLDivElement>(null);
  const decorRef2 = useRef<HTMLDivElement>(null);
  const decorRef3 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (decorRef1.current) {
        decorRef1.current.style.transform = `translateY(${scrollY * 0.3}px)`;
      }
      if (decorRef2.current) {
        decorRef2.current.style.transform = `translateY(${scrollY * 0.2}px)`;
      }
      if (decorRef3.current) {
        decorRef3.current.style.transform = `translateY(${scrollY * 0.25}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center bg-background overflow-hidden">
      {/* Decorative Background Elements */}
      <div
        ref={decorRef1}
        className="absolute top-20 right-10 w-64 h-64 border-2 border-primary/30 -rotate-5 pointer-events-none"
        style={{ transition: 'transform 0.1s linear' }}
      />
      <div
        ref={decorRef2}
        className="absolute bottom-32 left-20 w-96 h-48 border-2 border-secondary/20 rotate-8 pointer-events-none"
        style={{ transition: 'transform 0.1s linear' }}
      />
      <div
        ref={decorRef3}
        className="absolute top-1/2 right-1/4 w-32 h-32 border-2 border-accent/25 rotate-12 pointer-events-none hidden lg:block"
        style={{ transition: 'transform 0.1s linear' }}
      />

      <div className="max-w-7xl mx-auto px-6 py-20 md:py-0">
        <div className="grid md:grid-cols-5 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="md:col-span-3 space-y-8" data-reveal>
            {/* Badge */}
            <div className="inline-block bg-surface border border-primary text-secondary px-4 py-2 rounded-full text-xs uppercase tracking-wider">
              {siteContent.hero.badge}
            </div>

            {/* Headline */}
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-text leading-[1.05] tracking-tight">
              {siteContent.hero.headline}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {siteContent.hero.headlineAccent}
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-lg md:text-xl text-text-muted max-w-xl leading-relaxed">
              {siteContent.hero.subtext}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#contact');
                }}
                className="bg-primary text-background px-8 py-4 rounded-full font-bold uppercase text-sm hover:bg-secondary hover:shadow-neon transition-all duration-300 text-center"
              >
                {siteContent.hero.primaryCta}
              </a>
              <a
                href="#courses"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#courses');
                }}
                className="border-2 border-border text-text px-8 py-4 rounded-full font-bold uppercase text-sm hover:border-primary hover:text-primary transition-all duration-300 text-center"
              >
                {siteContent.hero.secondaryCta}
              </a>
            </div>

            {/* Social Proof */}
            <p className="text-sm text-text-muted">
              {siteContent.hero.socialProof}
            </p>
          </div>

          {/* Right Column - Testimonial Card */}
          <div className="md:col-span-2" data-reveal data-reveal-delay="200">
            <div className="bg-surface border-2 border-border p-6 hover:transform hover:-translate-y-2 hover:border-primary/50 transition-all duration-300">
              <p className="text-text text-lg italic mb-6">
                "{siteContent.hero.testimonial.quote}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-background font-bold">
                  {siteContent.hero.testimonial.initials}
                </div>
                <div>
                  <p className="text-text font-bold">{siteContent.hero.testimonial.author}</p>
                  <p className="text-text-muted text-sm">{siteContent.hero.testimonial.role}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
