import { Project } from '@/types';

export const siteData = {
  brand: {
    name: 'Zovixe Digital Studio',
    tagline: "Automate the operations your team can't scale",
    subtext: "Zovixe forward deploy engineers to automate operations across your business with AI systems, reimagining processes, and transforming experiences.",
  },
  navigation: [
    { label: 'Why Us', href: '#why-us' },
    { label: 'About Us', href: '#about-us' },
    { label: 'Portfolio', href: '#portfolio' },
  ],
  services: [
    { name: 'AI Implementation Partner', variant: 'dark', rotation: '-rotate-2' },
    { name: 'AI Consulting Partner', variant: 'outline', rotation: 'rotate-1' },
    { name: 'Enterprise AI Implementation', variant: 'dark', rotation: 'rotate-3' },
    { name: 'Forward Deployed Engineering', variant: 'outline', rotation: '-rotate-2' },
    { name: 'Startup Accelerator', variant: 'dark', rotation: 'rotate-2' },
  ],
  stats: {
    users: '6–8 wks',
    usersCaption: 'Production deployment',
    funding: '100+',
    fundingCaption: "Client facing interactions with our systems",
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
      title: 'OmniFlow Autonomous Workflow Engine',
      slug: 'omniflow-autonomous-workflow-engine',
      category: 'ai_implementation',
      category_label: 'AI Implementation Partner',
      headline: 'AI Implementation Partner',
      description:
        'Deploying end-to-end automated pipelines that synchronize lead ingestion, autonomous qualification, and CRM orchestration without manual touchpoints.',
      image_url: '/images/portfolio-marketing.jpg',
      quote: 'Eliminated 85% of routine operational overhead within 4 weeks.',
      client_name: 'OmniFlow Systems',
      order: 1,
      is_featured: true,
    },
    {
      id: 2,
      title: 'Cognitive Architecture Diagnostic',
      slug: 'cognitive-architecture-diagnostic',
      category: 'ai_consulting',
      category_label: 'AI Consulting Partner',
      headline: 'AI Consulting Partner',
      description:
        'Conducting in-depth systems audits, identifying AI automation leverage points, and designing a multi-agent architectural blueprint.',
      image_url: '/images/portfolio-marketing.jpg',
      quote: 'A clear, high-leverage roadmap that unlocked massive operational velocity.',
      client_name: 'Veritas Global Capital',
      order: 2,
      is_featured: false,
    },
    {
      id: 3,
      title: 'Aegis Enterprise Intelligence Platform',
      slug: 'aegis-enterprise-intelligence-platform',
      category: 'enterprise_ai',
      category_label: 'Enterprise AI Implementation',
      headline: 'Enterprise AI Implementation',
      description:
        'Architecting isolated private LLM pipelines, vector retrieval knowledge systems, and enterprise intelligence networks with strict data boundaries.',
      image_url: '/images/portfolio-marketing.jpg',
      quote: 'Enterprise-grade precision and air-gapped security for sensitive workflows.',
      client_name: 'Apex Industrial Cloud',
      order: 3,
      is_featured: false,
    },
    {
      id: 4,
      title: 'Rapid Operations Command Engine',
      slug: 'rapid-operations-command-engine',
      category: 'forward_deployed',
      category_label: 'Forward Deployed Engineering',
      headline: 'Forward Deployed Engineering',
      description:
        'Embedded forward-deployed engineers directly inside client teams to build custom integrations, automate telemetry, and eliminate workflow bottlenecks.',
      image_url: '/images/portfolio-marketing.jpg',
      quote: 'Hands-on engineering velocity that turned roadmap goals into live production code.',
      client_name: 'NexusLogic Robotics',
      order: 4,
      is_featured: false,
    },
    {
      id: 5,
      title: 'VentureScale AI Launchpad',
      slug: 'venturescale-ai-launchpad',
      category: 'startup_accelerator',
      category_label: 'Startup Accelerator',
      headline: 'Startup Accelerator',
      description:
        'Accelerating early-stage venture-backed teams from zero to scaled autonomous production with repeatable systems and modern modular architecture.',
      image_url: '/images/portfolio-marketing.jpg',
      quote: 'Cut time-to-market in half while building on resilient enterprise foundations.',
      client_name: 'VentureScale Labs',
      order: 5,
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
