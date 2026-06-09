import React from 'react';
import { Phone } from 'lucide-react';
import { hero, contactInfo } from '../lib/siteContent';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center bg-gradient-to-br from-surface via-white to-surface pt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8" data-reveal>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-primary leading-tight tracking-tight">
              {hero.headline}
            </h1>
            <p className="text-xl sm:text-2xl text-secondary leading-relaxed max-w-2xl">
              {hero.subtext}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={contactInfo.whatsappLink}
                className="inline-flex items-center justify-center px-8 py-4 bg-accent text-white text-lg font-semibold rounded-lg hover:bg-accent-hover hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
                target="_blank"
                rel="noopener noreferrer"
              >
                {hero.ctaPrimary}
              </a>
              <a
                href={contactInfo.phoneLink}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary text-lg font-semibold rounded-lg border-2 border-primary hover:bg-primary hover:text-white transition-all duration-200"
              >
                <Phone className="w-5 h-5" />
                {hero.ctaSecondary}
              </a>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="relative" data-reveal>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={hero.imageUrl}
                alt={hero.imageAlt}
                className="w-full h-auto object-cover"
              />
              {/* Overlay gradient for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent" />
            </div>
            {/* Decorative element */}
            <div className="absolute -z-10 top-8 right-8 w-full h-full bg-accent/10 rounded-2xl" />
          </div>
        </div>
      </div>

      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-accent/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-primary/5 rounded-full blur-3xl -z-10" />
    </section>
  );
};
