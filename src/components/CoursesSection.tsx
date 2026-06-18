import { Clock, Users as UsersIcon, BarChart } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function CoursesSection() {
  return (
    <section id="courses" className="bg-background py-16 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-12 max-w-3xl" data-reveal>
          <p className="text-secondary text-sm uppercase tracking-widest mb-4">
            {siteContent.courses.overline}
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text leading-tight tracking-tight mb-6">
            {siteContent.courses.headline}
          </h2>
          <p className="text-lg text-text-muted leading-relaxed">
            {siteContent.courses.subtext}
          </p>
        </div>

        {/* Courses Grid - Bento Style */}
        <div className="grid md:grid-cols-2 gap-6">
          {siteContent.courses.courses.map((course, index) => (
            <div
              key={index}
              className={`bg-surface border-2 border-border overflow-hidden hover:border-primary transition-all duration-300 group ${
                index === 0 ? 'md:col-span-2' : ''
              }`}
              data-reveal
              data-reveal-delay={index * 100}
            >
              {/* Course Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {course.tag && (
                  <div className="absolute top-4 left-4 bg-primary text-background px-3 py-1 text-xs font-bold uppercase tracking-wider">
                    {course.tag}
                  </div>
                )}
              </div>

              {/* Course Content */}
              <div className="p-8">
                <h3 className="text-2xl md:text-3xl font-bold text-text mb-3 group-hover:text-primary transition-colors duration-300">
                  {course.title}
                </h3>
                <p className="text-text-muted leading-relaxed mb-6">
                  {course.description}
                </p>

                {/* Course Meta */}
                <div className="flex flex-wrap gap-6 text-sm text-text-muted">
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-accent" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <UsersIcon size={16} className="text-accent" />
                    <span>{course.format}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BarChart size={16} className="text-accent" />
                    <span>{course.level}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center" data-reveal data-reveal-delay="400">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              const element = document.querySelector('#contact');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="inline-block bg-primary text-background px-8 py-4 rounded-full font-bold uppercase text-sm hover:bg-secondary hover:shadow-neon transition-all duration-300"
          >
            BOOK A FREE TRIAL LESSON
          </a>
        </div>
      </div>
    </section>
  );
}
