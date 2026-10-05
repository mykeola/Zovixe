import { Project } from '@/types';

export const siteData = {
  brand: {
    name: 'Zovixe Digital Studio',
    tagline: "Automate the operations your team can't scale",
    subtext: "We forward deploy engineers to automate operations across your business with AI systems.",
  },
  navigation: [
    { label: 'Why Us', href: '#why-us' },
    { label: 'About Us', href: '#about-us' },
    { label: 'Portfolio', href: '#portfolio' },
  ],
  services: [
    { name: 'Systems Audit', variant: 'dark', rotation: '-rotate-2' },
    { name: 'AI Workflows', variant: 'outline', rotation: 'rotate-1' },
    { name: 'Sales Automation', variant: 'dark', rotation: 'rotate-3' },
    { name: 'Onboarding', variant: 'outline', rotation: '-rotate-3' },
    { name: 'Support Systems', variant: 'outline', rotation: 'rotate-2' },
    { name: 'Operational Scaling', variant: 'dark', rotation: '-rotate-1' },
  ],
  stats: {
    users: '1.2M+',
    usersCaption: 'users interacted with websites built by us.',
    funding: '$3M',
    fundingCaption: "in funding raised by start-ups we've worked with.",
  },
  testimonial: {
    quote: 'Zovixe has been critical to us implementing AI workflows internally within our organization. By automating the messy, ad-hoc workflows our team was never able to standardize (sales handoffs, competitive intel, internal ops), Zovixe has let our reps focus solely on closing deals which is the most valuable thing they can be doing.',
    reviewers: [
      { initials: 'CC', name: 'Chris Cole' },
      { initials: 'AS', name: 'Alena Stone' },
    ],
  },
  whyUs: [
    {
      id: 'sales-automation',
      title: 'Sales Pipeline Automation',
      description:
        'Never let a high-value lead slip through the cracks. We implement intelligent systems that capture, qualify, and route leads automatically, ensuring your sales team only spends time closing warm prospects.',
    },
    {
      id: 'customer-onboarding',
      title: 'Frictionless Customer Onboarding',
      description:
        'Turn a disjointed client intake process into a seamless, automated experience. We build customized workflows that collect data, provision accounts, and guide new clients through their first steps with zero manual intervention.',
    },
    {
      id: 'support-systems',
      title: 'Operational & Support Systems',
      description:
        'Free up your expensive talent. We deploy internal AI tools and automated triage systems that handle routine queries, document retrieval, and basic support tickets so your core team can focus on high-leverage work.',
    },
    {
      id: 'systems-architecture',
      title: 'Structural Systems Architecture',
      description:
        'Most "AI consultants" simply want to sell you the latest generic chatbot. We take a structural approach. As systems architects, we diagnose bottlenecks and build the engine, ensuring your team knows exactly how to drive it.',
    },
    {
      id: 'how-we-work',
      title: 'How We Work',
      description: 'We build the systems that do the work, and work with you to get them into production.'
    },
  ],
  about: {
    heading: "Growth Shouldn't Break Your Business",
    description:
      "For service-based businesses and lean teams, rapid growth often exposes structural cracks. If your team is spending more time managing processes than delivering value, you have a systems problem. The Solution isn't more software. It's better architecture.",
    teamBadge: 'Established for Ambitious Teams',
    teamBadgeText:
      "We specialize in partnering with high-growth startups and service-based companies that have proven product-market fit but are struggling with the friction of scaling. We act as your dedicated systems architects.",
    imageSrc: '/images/team.jpg',
  },
  fallbackProjects: [
    {
      id: 1,
      title: 'WE LIKE YOU. TOO :)',
      slug: 'we-like-you-too',
      category: 'marketing',
      category_label: 'Marketing',
      headline: 'Marketing',
      description:
        'In a world saturated with digital noise, our client needed to make a bold statement and leave a lasting impression through immersive wall marketing strategy.',
      image_url: '/images/portfolio-marketing.jpg',
      quote: 'A bold statement that cut straight through the noise.',
      client_name: 'Zovixe Studio',
      order: 1,
      is_featured: true,
    },
    {
      id: 2,
      title: 'Apex Horizon Platform',
      slug: 'apex-horizon-platform',
      category: 'web_design',
      category_label: 'Web Design',
      headline: 'Web Design',
      description:
        'Designing an ultra-responsive, sleek SaaS frontend that increased demo conversions by 310% in the first quarter post-launch.',
      image_url: '/images/portfolio-marketing.jpg',
      quote: 'Fluid micro-interactions and seamless conversion funnels.',
      client_name: 'Apex Cloud Tech',
      order: 2,
      is_featured: false,
    },
    {
      id: 3,
      title: 'Lumina Aesthetic Brand System',
      slug: 'lumina-aesthetic-brand-system',
      category: 'branding',
      category_label: 'Branding',
      headline: 'Branding',
      description:
        'Complete visual identity overhaul including typographic rules, cohesive color design tokens, packaging, and tactile marketing collateral.',
      image_url: '/images/portfolio-marketing.jpg',
      quote: 'A distinct visual voice that commands premium pricing.',
      client_name: 'Lumina Lifestyle',
      order: 3,
      is_featured: false,
    },
    {
      id: 4,
      title: 'Viral Velocity Social Launch',
      slug: 'viral-velocity-social-launch',
      category: 'social_media',
      category_label: 'Social Media',
      headline: 'Social Media',
      description:
        'High-velocity short-form creative and paid audience targeting reaching 8.4M organic impressions with a 4.8x return on ad spend.',
      image_url: '/images/portfolio-marketing.jpg',
      quote: 'Engaging creative that drove massive brand adoption.',
      client_name: 'Velocity Ventures',
      order: 4,
      is_featured: false,
    },
  ] as Project[],
  clients: [
    { name: 'Todoist', logoText: 'todoist' },
    { name: 'Fiverr', logoText: 'fiverr.' },
    { name: 'Consbit', logoText: 'C〇NSBIT' },
    { name: 'Dropbox', logoText: 'Dropbox' },
    { name: 'Patex', logoText: 'patex' },
    { name: 'Creditcoin', logoText: 'Creditcoin' },
  ],
};
