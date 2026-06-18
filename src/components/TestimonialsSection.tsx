import { Star } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-surface py-16 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-12 text-center max-w-3xl mx-auto" data-reveal>
          <p className="text-secondary text-sm uppercase tracking-widest mb-4">
            {siteContent.testimonials.overline}
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text leading-tight tracking-tight">
            {siteContent.testimonials.headline}
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {siteContent.testimonials.testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-background border-2 border-border p-8 hover:border-primary transition-all duration-300"
              data-reveal
              data-reveal-delay={index * 100}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={20} className="fill-secondary text-secondary" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-text text-lg leading-relaxed mb-6 italic">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.author}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="text-text font-bold">{testimonial.author}</p>
                  <p className="text-text-muted text-sm">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
