/**
 * Vetwell Site Content
 * All copy, contact details, and asset URLs for the Vetwell veterinary services website
 */

export const contactInfo = {
  phone: '755029178332',
  phoneLink: 'tel:755029178332',
  whatsappLink: 'https://wa.me/755029178332',
  email: 'Cloths@gmail.com',
  emailLink: 'mailto:Cloths@gmail.com',
  address: 'Chennai',
} as const;

export const navigation = {
  logo: 'VETWELL',
  links: [
    { id: 'services', label: 'Services', href: '#services' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],
} as const;

export const hero = {
  headline: 'Expert Care for Your Beloved Pets',
  subtext: 'Professional veterinary services providing comprehensive healthcare for your furry family members. Trusted expertise, compassionate care, worldwide accessibility.',
  ctaPrimary: 'Book Consultation via WhatsApp',
  ctaSecondary: 'Call Us',
  imageUrl: 'https://images.unsplash.com/photo-1548681528-6a5c45b66b42?auto=format&fit=crop&w=1600&q=80',
  imageAlt: 'Veterinarian caring for a pet with compassion and professionalism',
} as const;

export const services = {
  headline: 'Our Veterinary Services',
  subtext: "Comprehensive care for every stage of your pet's life",
  ctaText: 'Schedule a Consultation',
  cards: [
    {
      id: 'examinations',
      icon: 'Stethoscope',
      title: 'Comprehensive Examinations',
      description: "Thorough health assessments and diagnostic evaluations to ensure your pet's optimal wellbeing and early detection of potential health issues.",
    },
    {
      id: 'preventive',
      icon: 'Shield',
      title: 'Preventive Care Programs',
      description: 'Vaccination schedules, parasite prevention, and wellness plans designed to keep your pet healthy and protected year-round.',
    },
    {
      id: 'surgical',
      icon: 'Activity',
      title: 'Surgical Procedures',
      description: 'Advanced surgical interventions performed with precision and care, from routine procedures to complex operations in our modern facility.',
    },
    {
      id: 'emergency',
      icon: 'Heart',
      title: 'Emergency Care',
      description: 'Urgent medical attention when your pet needs it most, with rapid response protocols and experienced emergency veterinarians.',
    },
    {
      id: 'dental',
      icon: 'Syringe',
      title: 'Dental Health Services',
      description: "Professional dental cleanings, oral examinations, and treatments to maintain your pet's dental health and prevent disease.",
    },
    {
      id: 'nutrition',
      icon: 'Apple',
      title: 'Nutrition Counseling',
      description: "Customized dietary plans and nutritional guidance tailored to your pet's specific needs, age, and health conditions.",
    },
  ],
} as const;

export const about = {
  eyebrow: 'About Vetwell',
  headline: 'Compassionate Veterinary Care You Can Trust',
  intro: 'At Vetwell, we believe every pet deserves exceptional healthcare delivered with compassion and expertise. Our team of dedicated veterinary professionals is committed to providing the highest standard of medical care for your beloved companions.',
  features: [
    {
      id: 'expertise',
      title: 'Expert Team',
      description: 'Highly trained veterinarians with years of experience in comprehensive pet healthcare.',
    },
    {
      id: 'modern',
      title: 'Modern Facilities',
      description: 'State-of-the-art medical equipment and comfortable treatment environments.',
    },
    {
      id: 'accessible',
      title: 'Worldwide Accessibility',
      description: 'Remote consultations and expert advice available through WhatsApp and phone.',
    },
    {
      id: 'compassion',
      title: 'Compassionate Approach',
      description: 'We treat every pet with the love and care they deserve, as if they were our own.',
    },
  ],
  imageUrl: 'https://images.unsplash.com/photo-1581888227599-779811939961?auto=format&fit=crop&w=1600&q=80',
  imageAlt: 'Modern veterinary clinic interior with caring professionals',
  stats: [
    { value: '10,000+', label: 'Pets Treated' },
    { value: '15+', label: 'Years Experience' },
    { value: '24/7', label: 'Emergency Support' },
  ],
} as const;

export const ctaSection = {
  headline: 'Ready to Give Your Pet the Best Care?',
  subtext: "Book a consultation today and experience the Vetwell difference. Our team is ready to answer your questions and provide expert guidance for your pet's health.",
  ctaPrimary: 'WhatsApp Consultation',
  ctaSecondary: 'Call Now',
} as const;

export const contactSection = {
  headline: 'Get in Touch',
  subtext: "We're here to help with all your pet care needs. Reach out through your preferred method.",
  methods: [
    {
      id: 'whatsapp',
      icon: 'MessageCircle',
      title: 'WhatsApp',
      detail: contactInfo.phone,
      link: contactInfo.whatsappLink,
      description: 'Quick consultations and bookings',
    },
    {
      id: 'phone',
      icon: 'Phone',
      title: 'Phone',
      detail: contactInfo.phone,
      link: contactInfo.phoneLink,
      description: 'Speak directly with our team',
    },
    {
      id: 'email',
      icon: 'Mail',
      title: 'Email',
      detail: contactInfo.email,
      link: contactInfo.emailLink,
      description: 'Send us your inquiries',
    },
  ],
} as const;

export const footer = {
  tagline: 'Expert care for your beloved pets',
  copyright: `© ${new Date().getFullYear()} Vetwell. All rights reserved.`,
  links: [
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
} as const;
