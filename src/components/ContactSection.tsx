import { useState } from 'react';
import { Clock, MapPin, Zap } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    level: '',
    goal: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send data to a backend
    alert('Thank you! We will contact you within 2 hours to schedule your free trial.');
    setFormData({ name: '', email: '', phone: '', level: '', goal: '' });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="bg-surface py-16 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-12 text-center max-w-3xl mx-auto" data-reveal>
          <p className="text-secondary text-sm uppercase tracking-widest mb-4">
            {siteContent.contact.overline}
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text leading-tight tracking-tight mb-6">
            {siteContent.contact.headline}
          </h2>
          <p className="text-lg text-text-muted leading-relaxed">
            {siteContent.contact.subtext}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2" data-reveal data-reveal-delay="100">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={siteContent.contact.form.namePlaceholder}
                  required
                  className="w-full bg-background border-2 border-border px-6 py-4 text-text placeholder-text-muted focus:border-primary focus:outline-none transition-colors duration-200"
                />
              </div>

              {/* Email */}
              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={siteContent.contact.form.emailPlaceholder}
                  required
                  className="w-full bg-background border-2 border-border px-6 py-4 text-text placeholder-text-muted focus:border-primary focus:outline-none transition-colors duration-200"
                />
              </div>

              {/* Phone */}
              <div>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder={siteContent.contact.form.phonePlaceholder}
                  className="w-full bg-background border-2 border-border px-6 py-4 text-text placeholder-text-muted focus:border-primary focus:outline-none transition-colors duration-200"
                />
              </div>

              {/* Level */}
              <div>
                <label className="block text-text text-sm font-bold uppercase tracking-wider mb-2">
                  {siteContent.contact.form.levelLabel}
                </label>
                <select
                  name="level"
                  value={formData.level}
                  onChange={handleChange}
                  required
                  className="w-full bg-background border-2 border-border px-6 py-4 text-text focus:border-primary focus:outline-none transition-colors duration-200"
                >
                  <option value="">Select your level</option>
                  {siteContent.contact.form.levelOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {/* Goal */}
              <div>
                <label className="block text-text text-sm font-bold uppercase tracking-wider mb-2">
                  {siteContent.contact.form.goalLabel}
                </label>
                <select
                  name="goal"
                  value={formData.goal}
                  onChange={handleChange}
                  required
                  className="w-full bg-background border-2 border-border px-6 py-4 text-text focus:border-primary focus:outline-none transition-colors duration-200"
                >
                  <option value="">Select your goal</option>
                  {siteContent.contact.form.goalOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-primary text-background px-8 py-5 rounded-full font-bold uppercase text-sm hover:bg-secondary hover:shadow-neon transition-all duration-300"
              >
                {siteContent.contact.form.submitButton}
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8" data-reveal data-reveal-delay="200">
            <div className="bg-background border-2 border-border p-6">
              <Clock size={32} className="text-accent mb-4" />
              <h3 className="text-text font-bold text-lg mb-2">
                {siteContent.contact.info.hours}
              </h3>
              <p className="text-text-muted">{siteContent.contact.info.hoursDetail}</p>
            </div>

            <div className="bg-background border-2 border-border p-6">
              <MapPin size={32} className="text-accent mb-4" />
              <h3 className="text-text font-bold text-lg mb-2">
                {siteContent.contact.info.location}
              </h3>
              <p className="text-text-muted">{siteContent.contact.info.locationDetail}</p>
            </div>

            <div className="bg-background border-2 border-border p-6">
              <Zap size={32} className="text-accent mb-4" />
              <h3 className="text-text font-bold text-lg mb-2">
                {siteContent.contact.info.response}
              </h3>
              <p className="text-text-muted">
                Fill out the form and we'll get back to you ASAP to schedule your free 45-minute trial lesson.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
