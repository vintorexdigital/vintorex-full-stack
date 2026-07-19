// Shared brand + content data — single source of truth for the marketing site.
// Keep in sync with /server/src/config/constants.js (backend) and /mobile (app).

export const BRAND = {
  name: 'Vintorex Digital Solution',
  tagline:
    'A Coimbatore-based digital marketing team focused on turning data into measurable business results.',
  primary: 'rgb(124 58 237)', // violet accent
  primaryHex: '#7C3AED',
  whatsapp: 'https://wa.me/8667209838',
  phone: '+91 866 720 9838',
  phoneHref: 'tel:+918667209838',
  email: 'vintorexdigital@gmail.com',
  address: '38 Bankers Colony Phase 2, Cheran Ma Nagar, Coimbatore 641035',
  social: {
    facebook: 'https://facebook.com/Vintorex_DM',
    instagram: 'https://instagram.com/Vintorex_DM',
    twitter: 'https://x.com/Vintorex_DM',
    youtube: 'https://youtube.com/@Vintorex_DM',
    whatsapp: 'https://wa.me/8667209838',
  },
};

export type Service = {
  number: string;
  title: string;
  description: string;
  href: string;
  icon: string;
};

export const SERVICES: Service[] = [
  {
    number: '01',
    title: 'Full Stack Web Development',
    description: 'Fast, scalable web apps built with the MERN stack and modern frameworks.',
    href: '/services#full-stack-web-development',
    icon: '🌐',
  },
  {
    number: '02',
    title: 'Native & Cross-Platform App Development',
    description: 'Android & iOS apps with a single React Native codebase.',
    href: '/services#app-development',
    icon: '📱',
  },
  {
    number: '03',
    title: 'Meta Ads Management',
    description: 'Facebook & Instagram ad campaigns engineered for ROAS.',
    href: '/services#meta-ads',
    icon: '📣',
  },
  {
    number: '04',
    title: 'Google Ads & SEO / SEM',
    description: 'Rank higher and pay less with data-driven search marketing.',
    href: '/services#seo-sem',
    icon: '🔍',
  },
  {
    number: '05',
    title: 'Social Media Marketing',
    description: 'Always-on content and community growth across platforms.',
    href: '/services#social-media-marketing',
    icon: '💬',
  },
  {
    number: '06',
    title: 'Content Marketing & Branding',
    description: 'Brand storytelling that earns trust and rankings.',
    href: '/services#content-marketing',
    icon: '✍️',
  },
  {
    number: '07',
    title: 'Cloud Services',
    description: 'Hosting, migration, DevOps and managed cloud infrastructure.',
    href: '/services#cloud-services',
    icon: '☁️',
  },
  {
    number: '08',
    title: 'UI/UX Design',
    description: 'Research-led product design that converts.',
    href: '/services#ui-ux-design',
    icon: '🎨',
  },
];

export type NavLink = { label: string; href: string };

export const NAV_LINKS: NavLink[] = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export type WorkItem = {
  slug: string;
  title: string;
  client: string;
  industry: string;
  year: number;
  url: string;
  tags: string[];
  image: string;
  summary: string;
};

export const WORK: WorkItem[] = [
  {
    slug: 'world-of-idols',
    title: 'The World of Idols',
    client: 'World of Idols',
    industry: 'Pop-culture / E-commerce',
    year: 2024,
    url: 'worldofidols.com',
    tags: ['Web Design', 'Shopify', 'Branding'],
    image: '/work/world-of-idols.jpg',
    summary: 'Immersive brand experience and storefront for a pop-culture collectibles client.',
  },
  {
    slug: 'electrical-mechanical-solutions',
    title: 'Electrical & Mechanical Solutions',
    client: 'EMS Providers',
    industry: 'Industrial',
    year: 2023,
    url: 'ems.example.com',
    tags: ['Web Design', 'Lead Gen', 'SEO'],
    image: '/work/electrical-mechanical.jpg',
    summary: 'Lead-gen site and catalogue for an industrial solutions provider.',
  },
  {
    slug: 'meta-launch-q3',
    title: 'Meta Launch Q3',
    client: 'D2C Brand',
    industry: 'Retail / D2C',
    year: 2024,
    url: 'meta.case',
    tags: ['Meta Ads', 'Performance', 'CRO'],
    image: '/work/meta-launch.jpg',
    summary: 'Full-funnel campaign driving 3.2x ROAS for a D2C brand.',
  },
  {
    slug: 'coimbatore-cafe',
    title: 'Coimbatore Café Co.',
    client: 'Café Co.',
    industry: 'Hospitality',
    year: 2023,
    url: 'cafe.example.com',
    tags: ['Social Media', 'Branding', 'Content'],
    image: '/work/coimbatore-cafe.jpg',
    summary: 'Social-first rebrand and content engine that doubled footfall.',
  },
  {
    slug: 'finvoice-app',
    title: 'FinVoice App',
    client: 'FinVoice',
    industry: 'Fintech',
    year: 2024,
    url: 'finvoice.app',
    tags: ['App Dev', 'UI/UX', 'Cloud'],
    image: '/work/finvoice-app.jpg',
    summary: 'Cross-platform invoicing app shipped to Android & iOS in 12 weeks.',
  },
  {
    slug: 'greenroof-seo',
    title: 'GreenRoof SEO',
    client: 'GreenRoof',
    industry: 'Sustainability',
    year: 2022,
    url: 'greenroof.example.com',
    tags: ['SEO', 'Content', 'Analytics'],
    image: '/work/greenroof.jpg',
    summary: 'Organic-traffic program that grew qualified leads 240% YoY.',
  },
];

export type Stat = { value: number; suffix: string; label: string };

export const STATS: Stat[] = [
  { value: 120, suffix: '+', label: 'Projects delivered' },
  { value: 3.2, suffix: 'x', label: 'Avg. ROAS' },
  { value: 98, suffix: '%', label: 'Client satisfaction' },
  { value: 7, suffix: '+', label: 'Years active' },
];

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export const PROCESS: ProcessStep[] = [
  {
    number: '01',
    title: 'Strategy',
    description: 'We audit your market, data and goals, then map a measurable growth plan.',
  },
  {
    number: '02',
    title: 'Design',
    description: 'Research-led UX and bold brand systems that earn attention and trust.',
  },
  {
    number: '03',
    title: 'Build',
    description: 'Fast, scalable web and app engineering shipped in tight iterations.',
  },
  {
    number: '04',
    title: 'Optimise',
    description: 'Continuous testing, reporting and refinement against real business KPIs.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'Vintorex reshaped our online presence — traffic and qualified leads climbed steadily within the first quarter.',
    author: 'Operations Lead, Industrial Client',
  },
  {
    quote:
      'Their Meta ads management turned ad spend into predictable pipeline. Engagement and sales both went up.',
    author: 'Founder, D2C Brand',
  },
];

export const TECH_STACK = [
  'React',
  'Next.js',
  'React Native',
  'Node.js',
  'MongoDB',
  'TypeScript',
  'Tailwind',
  'Framer Motion',
  'Meta Ads',
  'Google Ads',
  'Figma',
  'AWS',
  'Vercel',
  'Shopify',
];

export const MARQUEE_PHRASES = ["Let's build", 'Vintorex', "Let's grow", 'Digital'];

export const CTA_KEYWORDS = [
  'Web',
  'Apps',
  'Ads',
  'SEO',
  'Branding',
  'Cloud',
  'Automation',
  'Growth',
];

export const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || 'http://127.0.0.1:4000/api';
