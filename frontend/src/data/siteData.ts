import { Project } from '@/types';

export const siteData = {
  brand: {
    name: 'FirstPlace',
    tagline: 'We drive growth to your business',
    subtext: "Unlock your brand's potential with our proven marketing expertise. From strategy to execution, we drive growth.",
  },
  navigation: [
    { label: 'Why Us', href: '#why-us' },
    { label: 'About Us', href: '#about-us' },
    { label: 'Portfolio', href: '#portfolio' },
  ],
  services: [
    { name: 'Web Design', variant: 'dark', rotation: '-rotate-2' },
    { name: 'Social Media', variant: 'outline', rotation: 'rotate-1' },
    { name: 'Marketing', variant: 'dark', rotation: 'rotate-3' },
    { name: 'Paid Ads', variant: 'outline', rotation: '-rotate-3' },
    { name: 'Branding', variant: 'outline', rotation: 'rotate-2' },
    { name: 'Content Creation', variant: 'dark', rotation: '-rotate-1' },
  ],
  stats: {
    users: '1.2M+',
    usersCaption: 'users interacted with websites built by us.',
    funding: '$3M',
    fundingCaption: "in funding raised by start-ups we've worked with.",
  },
  testimonial: {
    quote: 'The final product exceeded my expectations. Impressed with the results!',
    reviewers: [
      { initials: 'CC', name: 'Chris Cole' },
      { initials: 'AS', name: 'Alena Stone' },
    ],
  },
  whyUs: [
    {
      id: 'expertise',
      title: 'Expertise and Specialization',
      description:
        'Access to a team with expertise in various marketing disciplines, ensuring your campaigns are well-founded and effective.',
    },
    {
      id: 'perspective',
      title: 'Fresh Perspectives',
      description:
        "We bring an outsider's perspective to your brand. This fresh perspective can help you stay ahead and adapt to changing market trends.",
    },
    {
      id: 'scalability',
      title: 'Scalability and Flexibility',
      description:
        "Whether you're a small startup or a large corporation, we can help you scale your services to meet your needs.",
    },
    {
      id: 'resources',
      title: 'Resource Optimization',
      description:
        'Instead of hiring and training an in-house team, you can tap into our existing infrastructure, saving both time and money.',
    },
  ],
  about: {
    heading: 'Get to know us a little more',
    description:
      "Our approach combines strategic thinking with innovative tactics to drive tangible results and achieve our clients' goals. We are dedicated to delivering exceptional value and helping businesses thrive in the ever-evolving marketplace.",
    teamBadge: '#1 Team!',
    teamBadgeText:
      "We've helped hundreds of partners, ranging from startups to medium-sized businesses achieve their goals. And stellar feedback — is our reward!",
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
      client_name: 'FirstPlace Studio',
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
