/**
 * ============================================================
 * SITE CONFIG — edit this file to customize your site
 * ============================================================
 * Every hardcoded value in every component comes from here.
 * You should only need to touch this file + src/pages/ to
 * launch a fully functional local-service business website.
 * ============================================================
 */

export const config = {
  // ----------------------------------------------------------
  // BUSINESS IDENTITY
  // ----------------------------------------------------------
  name: 'Your Business LLC',               // Full legal name
  shortName: 'Your Business',              // Used in nav, headings
  tagline: "Your City's Most Trusted Service Team",
  founded: '2017',
  url: 'https://www.yourbusiness.com',     // No trailing slash

  // ----------------------------------------------------------
  // CONTACT
  // ----------------------------------------------------------
  phone: '(555) 000-0000',                 // Displayed format
  phoneE164: '+15550000000',               // tel: href format (+1...)
  email: 'hello@yourbusiness.com',
  address: {
    street: '',                            // Optional — for schema
    city: 'Your City',
    state: 'VA',
    zip: '',
    country: 'US',
  },
  hours: 'Mo-Su 08:00-20:00',             // Schema openingHours format
  serviceRadius: '50mi',

  // ----------------------------------------------------------
  // SOCIAL
  // ----------------------------------------------------------
  social: {
    facebook: 'https://facebook.com/yourbusiness',
    instagram: 'https://instagram.com/yourbusiness',
    linkedin: 'https://linkedin.com/company/yourbusiness',
  },

  // ----------------------------------------------------------
  // INTEGRATIONS
  // ----------------------------------------------------------
  web3formsKey: 'YOUR_WEB3FORMS_KEY',     // https://web3forms.com

  // ----------------------------------------------------------
  // SEO / SCHEMA
  // ----------------------------------------------------------
  seo: {
    schemaType: 'LocalBusiness',           // e.g. MovingCompany, Plumber, HomeAndConstructionBusiness
    rating: '4.9',
    reviewCount: '200',
    priceRange: '$$',
  },
  serviceAreas: [
    'Your City, ST',
    'Nearby City, ST',
    'Another Area, ST',
  ],

  // ----------------------------------------------------------
  // HERO SECTION
  // ----------------------------------------------------------
  hero: {
    badge: 'Voted #1 in Your City 2024',   // Orange award badge above headline
    headline: "Your City's",
    headlineAccent: 'Most Trusted',        // Orange highlighted word(s) in headline
    headlineEnd: 'Service Team',
    subhead: 'Licensed & Insured. Transparent pricing with zero hidden fees. 95%+ five-star reviews from families across Your City and surrounding areas.',
    image: '/images/hero-team.jpg',        // Optional right-column photo
    imageBadge: '#1 Rated · 2024',
  },

  // ----------------------------------------------------------
  // TRUST BAR (4 signals shown below hero)
  // ----------------------------------------------------------
  trustBar: [
    { icon: 'shield', text: 'Licensed & Insured' },
    { icon: 'star',   text: '95%+ Five-Star Reviews' },
    { icon: 'clock',  text: 'Transparent Hourly Pricing' },
    { icon: 'heart',  text: 'Serving Our Community' },
  ],

  // ----------------------------------------------------------
  // STATS (count-up animation)
  // ----------------------------------------------------------
  stats: [
    { value: '1000',  suffix: '+', label: 'Jobs Completed',  color: '#F97316' },
    { value: '95',    suffix: '%+', label: 'Five-Star Reviews', color: '#22C55E' },
    { value: '1',     prefix: '#', label: 'Rated 2024',      color: '#60A5FA' },
    { value: '0',     prefix: '$', label: 'Hidden Fees',     color: '#A78BFA' },
  ],

  // ----------------------------------------------------------
  // WHY US (3 differentiators)
  // ----------------------------------------------------------
  whyUs: {
    label: 'Why Choose Us',
    title: 'Moving made simple, honest, and affordable',
    sub: 'We built this company around one idea: you deserve a service team that treats you fairly, shows up on time, and doesn\'t surprise you with the bill.',
    cards: [
      {
        icon: 'clock',
        color: '#F97316',
        title: 'Only Pay for Time We\'re Working',
        desc: 'Unlike competitors who inflate flat-rate estimates, you only pay for the actual time we\'re on the job. The clock starts when we arrive, stops when we\'re done.',
      },
      {
        icon: 'shield',
        color: '#22C55E',
        title: 'Your Job, Our Responsibility',
        desc: 'We\'re fully licensed and insured in [State]. If anything goes wrong, we take responsibility — no excuses, no runaround.',
      },
      {
        icon: 'zap',
        color: '#60A5FA',
        title: 'Fast, No-Obligation Quotes',
        desc: 'Get a clear, detailed estimate in under 60 seconds. No commitment required. We\'ll walk you through every cost before you book.',
      },
    ],
  },

  // ----------------------------------------------------------
  // HOW IT WORKS (3 steps)
  // ----------------------------------------------------------
  howItWorks: {
    label: 'How It Works',
    title: 'Three steps to a stress-free job',
    sub: 'We\'ve made it as simple as possible. No hidden steps, no confusing process.',
    steps: [
      {
        icon: 'file-text',
        title: 'Get a Quote',
        desc: 'Fill out our quick estimate form or give us a call. We\'ll provide a detailed, transparent quote with no surprise add-ons.',
      },
      {
        icon: 'calendar',
        title: 'Schedule Your Date',
        desc: 'Pick your date and time. We confirm within 24 hours. Available 7 days a week, 8 AM to 8 PM.',
      },
      {
        icon: 'check',
        title: 'We Handle the Rest',
        desc: 'Our crew arrives on time, works efficiently, and you only pay for actual time worked. Simple.',
      },
    ],
  },

  // ----------------------------------------------------------
  // SERVICES (shown in nav dropdown, services page, homepage)
  // ----------------------------------------------------------
  services: [
    {
      name: 'Service One',
      slug: 'service-one',
      description: 'Short description of this service. What makes it great, who it\'s for.',
      image: '/images/service-one.jpg',
      icon: 'home',
    },
    {
      name: 'Service Two',
      slug: 'service-two',
      description: 'Short description of this service. What makes it great, who it\'s for.',
      image: '/images/service-two.jpg',
      icon: 'building',
    },
    {
      name: 'Service Three',
      slug: 'service-three',
      description: 'Short description of this service. What makes it great, who it\'s for.',
      image: '/images/service-three.jpg',
      icon: 'truck',
    },
  ],

  // ----------------------------------------------------------
  // PRICING TIERS (3 recommended)
  // ----------------------------------------------------------
  pricing: {
    label: 'Pricing',
    title: 'Affordable, straightforward pricing',
    sub: 'You\'ll never be surprised by your bill. We charge an honest rate — nothing more. Your exact price is confirmed before you book.',
    tiers: [
      {
        name: 'Tier One',
        description: 'Perfect for smaller jobs',
        featured: false,
        features: [
          'Feature one included',
          'Feature two included',
          'Feature three included',
          'Free cancellation 24h+',
        ],
      },
      {
        name: 'Tier Two',
        description: 'Most popular — ideal for standard jobs',
        featured: true,
        features: [
          'Everything in Tier One',
          'Additional feature here',
          'Additional feature here',
          'Priority scheduling',
          'Free cancellation 24h+',
        ],
      },
      {
        name: 'Custom',
        description: 'Large or complex jobs',
        featured: false,
        features: [
          'Everything in Tier Two',
          'Custom scope and pricing',
          'Dedicated account manager',
          'Flexible scheduling',
        ],
      },
    ],
  },

  // ----------------------------------------------------------
  // FAQ (10 questions)
  // ----------------------------------------------------------
  faqs: [
    {
      q: 'How is your pricing structured?',
      a: 'We charge an hourly rate. The clock starts when our team arrives and stops when the job is complete. You only pay for actual time worked — no hidden fees, ever.',
    },
    {
      q: 'What areas do you serve?',
      a: 'We serve Your City and surrounding areas within approximately 50 miles. Call us if you\'re unsure whether we cover your location.',
    },
    {
      q: 'Are you licensed and insured?',
      a: 'Yes. We are fully licensed and insured in [State]. We take full responsibility for any damage caused by our team during the job.',
    },
    {
      q: 'What if something gets damaged?',
      a: 'We\'re fully insured and take responsibility for damage caused by our crew. Claims must be reported within 48 hours of job completion.',
    },
    {
      q: 'How far in advance should I book?',
      a: 'We recommend booking 1–2 weeks in advance for the best availability, especially on weekends. That said, we often have same-week openings.',
    },
    {
      q: 'What payment methods do you accept?',
      a: 'We accept all major credit/debit cards, PayPal, and Apple Pay. Payment is due after the job is completed.',
    },
    {
      q: 'Can I cancel or reschedule?',
      a: 'Yes. Cancellations or rescheduling with 24+ hours notice incur no fees. Within 24 hours, a small cancellation fee may apply.',
    },
    {
      q: 'Do you offer free estimates?',
      a: 'Yes — our estimates are always free and no-obligation. Fill out the form on our site or give us a call.',
    },
    {
      q: 'Do you work on weekends?',
      a: 'Yes, we operate 7 days a week from 8 AM to 8 PM. Weekend availability fills quickly, so book early.',
    },
    {
      q: 'How long will my job take?',
      a: 'It depends on the scope of work. We\'ll give you a time estimate during your free quote so you can plan accordingly.',
    },
  ],

  // ----------------------------------------------------------
  // TESTIMONIALS (add real Google reviews here)
  // ----------------------------------------------------------
  testimonials: [
    {
      name: 'Jane D.',
      text: 'Absolutely fantastic service! The team was on time, professional, and went above and beyond. I\'ll definitely be using them again.',
    },
    {
      name: 'Michael S.',
      text: 'Best experience I\'ve had. Responsive, careful, and genuinely nice people. Highly recommend to anyone in the area.',
    },
    {
      name: 'Sarah T.',
      text: 'Incredibly professional from start to finish. Fair pricing, no surprises on the bill, and they finished faster than expected.',
    },
    {
      name: 'David W.',
      text: 'I called last minute and they came through. Efficient, courteous, and handled everything with care. 5 stars.',
    },
    {
      name: 'Emily R.',
      text: 'Could not be more pleased. They made the whole process stress-free. Worth every penny. Will absolutely use again.',
    },
    {
      name: 'Robert K.',
      text: 'Professional, punctual, and affordable. The best in the area, without question. Highly recommend this team.',
    },
  ],

  // ----------------------------------------------------------
  // CTA SECTION
  // ----------------------------------------------------------
  cta: {
    label: 'Free Estimate',
    headline: 'Ready to get started?',
    sub: 'Get a free estimate in under 60 seconds. No commitment required.',
    trustPoints: [
      'Licensed & Insured in [State]',
      'Transparent pricing — no hidden fees',
      'Available 7 days a week',
      'Free cancellation with 24h notice',
      'Responds within 2 hours',
      'Serving Your City since [Year]',
    ],
  },

  // ----------------------------------------------------------
  // FOOTER
  // ----------------------------------------------------------
  footer: {
    tagline: "Your City's most trusted service team. Licensed, insured, and committed to making every job stress-free.",
    charity: '',  // Optional: 'Supporting [Cause]' — leave empty to hide
    bottomBar: 'Licensed & Insured in [State] · Your City, ST',
  },
};
