import React from 'react';
import { about } from '../lib/siteContent';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Eyebrow */}
        <div className="text-center mb-6" data-reveal>
          <span className="inline-block text-sm font-semibold text-accent uppercase tracking-wider">
            {about.eyebrow}
          </span>
        </div>

        {/* Section Header */}
        <div className="text-center mb-12" data-reveal>
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            {about.headline}
          </h2>
          <p className="text-xl text-secondary max-w-3xl mx-auto leading-relaxed">
            {about.intro}
          </p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-3 gap-8 mb-16 max-w-4xl mx-auto" data-reveal>
          {about.stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">
                {stat.value}
              </div>
              <div className="text-sm md:text-base text-secondary font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Column */}
          <div className="relative order-2 lg:order-1" data-reveal>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={about.imageUrl}
                alt={about.imageAlt}
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -z-10 -bottom-6 -left-6 w-full h-full bg-primary/10 rounded-2xl" />
          </div>

          {/* Features Column */}
          <div className="space-y-6 order-1 lg:order-2" data-reveal>
            {about.features.map((feature, index) => (
              <div
                key={feature.id}
                className="bg-white rounded-xl p-6 border border-slate-200 hover:border-accent/50 hover:shadow-lg transition-all duration-300"
                data-reveal
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <h3 className="text-xl font-semibold text-primary mb-2">
                  {feature.title}
                </h3>
                <p className="text-secondary leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
