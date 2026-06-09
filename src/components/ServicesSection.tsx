import React from 'react';
import { Stethoscope, Shield, Activity, Heart, Syringe, Apple, LucideIcon } from 'lucide-react';
import { services, contactInfo } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  Stethoscope,
  Shield,
  Activity,
  Heart,
  Syringe,
  Apple,
};

export const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16" data-reveal>
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            {services.headline}
          </h2>
          <p className="text-xl text-secondary max-w-2xl mx-auto">
            {services.subtext}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.cards.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <div
                key={service.id}
                className="group relative border border-slate-200 rounded-xl p-8 hover:shadow-xl hover:border-accent/50 transition-all duration-300"
                data-reveal
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Icon */}
                <div className="flex items-center justify-center w-14 h-14 bg-accent/10 rounded-lg mb-6 group-hover:bg-accent/20 group-hover:scale-110 transition-all duration-300">
                  <Icon className="w-7 h-7 text-accent" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-primary mb-3">
                  {service.title}
                </h3>
                <p className="text-secondary leading-relaxed">
                  {service.description}
                </p>

                {/* Hover gradient accent */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/0 via-accent/0 to-accent/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-16" data-reveal>
          <a
            href={contactInfo.whatsappLink}
            className="inline-flex items-center justify-center px-8 py-4 bg-accent text-white text-lg font-semibold rounded-lg hover:bg-accent-hover hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
            target="_blank"
            rel="noopener noreferrer"
          >
            {services.ctaText}
          </a>
        </div>
      </div>
    </section>
  );
};
