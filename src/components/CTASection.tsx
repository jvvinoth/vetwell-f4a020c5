import React from 'react';
import { Phone } from 'lucide-react';
import { ctaSection, contactInfo } from '../lib/siteContent';

export const CTASection: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-br from-primary via-primary to-primary/90 text-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div data-reveal>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {ctaSection.headline}
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
            {ctaSection.subtext}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={contactInfo.whatsappLink}
              className="inline-flex items-center justify-center px-8 py-4 bg-accent text-white text-lg font-semibold rounded-lg hover:bg-accent-hover hover:scale-105 transition-all duration-200 shadow-xl"
              target="_blank"
              rel="noopener noreferrer"
            >
              {ctaSection.ctaPrimary}
            </a>
            <a
              href={contactInfo.phoneLink}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary text-lg font-semibold rounded-lg hover:bg-white/90 transition-all duration-200 shadow-xl"
            >
              <Phone className="w-5 h-5" />
              {ctaSection.ctaSecondary}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
