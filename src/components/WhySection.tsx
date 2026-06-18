import { Users, Calendar, TrendingUp, MessageCircle, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  Users,
  Calendar,
  TrendingUp,
  MessageCircle,
};

export default function WhySection() {
  return (
    <section id="why" className="bg-background py-16 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-12" data-reveal>
          <p className="text-secondary text-sm uppercase tracking-widest mb-4">
            {siteContent.why.overline}
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text max-w-3xl leading-tight tracking-tight">
            {siteContent.why.headline}
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {siteContent.why.cards.map((card, index) => {
            const Icon = iconMap[card.icon];
            return (
              <div
                key={index}
                className="bg-surface border-2 border-border p-8 hover:border-primary transition-all duration-300 group"
                data-reveal
                data-reveal-delay={index * 100}
              >
                <Icon
                  size={40}
                  className="text-primary stroke-[1.5] mb-4 group-hover:scale-110 transition-transform duration-300"
                />
                <h3 className="text-2xl font-bold text-text mb-3">
                  {card.title}
                </h3>
                <p className="text-text-muted leading-relaxed">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
