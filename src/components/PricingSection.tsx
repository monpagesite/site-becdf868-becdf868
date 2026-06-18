import { Check } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function PricingSection() {
  return (
    <section id="pricing" className="bg-background py-16 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-12 text-center max-w-3xl mx-auto" data-reveal>
          <p className="text-secondary text-sm uppercase tracking-widest mb-4">
            {siteContent.pricing.overline}
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text leading-tight tracking-tight mb-6">
            {siteContent.pricing.headline}
          </h2>
          <p className="text-lg text-text-muted leading-relaxed">
            {siteContent.pricing.subtext}
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {siteContent.pricing.plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-surface border-2 p-8 transition-all duration-300 ${
                plan.highlighted
                  ? 'border-primary relative'
                  : 'border-border hover:border-primary'
              }`}
              data-reveal
              data-reveal-delay={index * 100}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-secondary text-background px-4 py-1 text-xs font-bold uppercase tracking-wider">
                  {plan.badge}
                </div>
              )}

              {/* Plan Header */}
              <div className="mb-6 pb-6 border-b border-border">
                <h3 className="text-2xl font-bold text-text mb-2">{plan.name}</h3>
                <p className="text-text-muted text-sm mb-4">{plan.description}</p>
                <div className="flex items-baseline">
                  <span className="text-4xl md:text-5xl font-bold text-text">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-text-muted ml-2">{plan.period}</span>
                  )}
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check size={20} className="text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-text-muted">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.querySelector('#contact');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className={`block w-full py-4 rounded-full font-bold uppercase text-sm text-center transition-all duration-300 ${
                  plan.highlighted
                    ? 'bg-primary text-background hover:bg-secondary hover:shadow-neon'
                    : 'bg-surface border-2 border-border text-text hover:border-primary hover:text-primary'
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
