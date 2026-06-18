import { Instagram, Twitter, Facebook, Youtube } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const socialIconMap = {
  Instagram,
  Twitter,
  Facebook,
  Youtube,
};

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-4">
              {siteContent.header.logo}
            </h3>
            <p className="text-text-muted text-lg mb-6 max-w-sm">
              {siteContent.footer.tagline}
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              {siteContent.footer.social.map((social) => {
                const Icon = socialIconMap[social.platform as keyof typeof socialIconMap];
                return (
                  <a
                    key={social.platform}
                    href={social.href}
                    className="w-10 h-10 border-2 border-border flex items-center justify-center text-text-muted hover:border-primary hover:text-primary transition-all duration-200"
                    aria-label={social.platform}
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-text font-bold uppercase text-sm tracking-wider mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              {siteContent.footer.links.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-text-muted hover:text-primary transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="text-text font-bold uppercase text-sm tracking-wider mb-4">
              Resources
            </h4>
            <ul className="space-y-3">
              {siteContent.footer.links.resources.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-text-muted hover:text-primary transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-text font-bold uppercase text-sm tracking-wider mb-4">
              Legal
            </h4>
            <ul className="space-y-3">
              {siteContent.footer.links.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-text-muted hover:text-primary transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-border">
          <p className="text-text-muted text-sm text-center">
            {siteContent.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
