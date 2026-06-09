import React from 'react';
import { MessageCircle, Phone, Mail, LucideIcon } from 'lucide-react';
import { contactSection } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  MessageCircle,
  Phone,
  Mail,
};

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16" data-reveal>
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            {contactSection.headline}
          </h2>
          <p className="text-xl text-secondary max-w-2xl mx-auto">
            {contactSection.subtext}
          </p>
        </div>

        {/* Contact Methods Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {contactSection.methods.map((method, index) => {
            const Icon = iconMap[method.icon];
            return (
              <a
                key={method.id}
                href={method.link}
                className="group block bg-surface border border-slate-200 rounded-xl p-8 hover:border-accent hover:shadow-xl transition-all duration-300"
                data-reveal
                style={{ animationDelay: `${index * 100}ms` }}
                target={method.id === 'whatsapp' ? '_blank' : undefined}
                rel={method.id === 'whatsapp' ? 'noopener noreferrer' : undefined}
              >
                {/* Icon */}
                <div className="flex items-center justify-center w-14 h-14 bg-accent/10 rounded-lg mb-6 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                  <Icon className="w-7 h-7 text-accent group-hover:text-white transition-colors duration-300" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-primary mb-2">
                  {method.title}
                </h3>
                <p className="text-accent font-semibold mb-2 break-all">
                  {method.detail}
                </p>
                <p className="text-sm text-secondary">
                  {method.description}
                </p>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
