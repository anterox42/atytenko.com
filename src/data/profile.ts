export interface Stat {
  value: string;
  label: string;
}

export interface Job {
  company: string;
  period: string;
  domain: string;
  points: string[];
  stats?: Stat[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Degree {
  degree: string;
  school: string;
  period: string;
}

export interface Language {
  name: string;
  level: string;
}

export interface Link {
  label: string;
  href: string;
  handle: string;
}

export interface Profile {
  name: string;
  headline: string;
  location: string;
  countryCode: string;
  siteUrl: string;
  description: string;
  pitch: string;
  email: string;
  linkedin: Link;
  github: Link;
  about: string[];
  experience: Job[];
  skills: SkillGroup[];
  education: Degree[];
  languages: Language[];
  contactLine: string;
}

export const profile: Profile = {
  name: 'Andrii Tytenko',
  headline: 'Product Engineer (frontend + AI)',
  location: 'Spain',
  countryCode: 'ES',
  siteUrl: 'https://atytenko.com',
  description:
    'Andrii Tytenko, Product Engineer (frontend + AI) in Spain. React and TypeScript for fast public sites, data-heavy dashboards and AI features in the browser.',
  pitch:
    'I build fast, SEO-driven public sites and data-heavy dashboards with React and TypeScript, and bring AI-driven features into the browser.',
  email: 'me@atytenko.com',
  linkedin: {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/tytenko/',
    handle: 'in/tytenko',
  },
  github: {
    label: 'GitHub',
    href: 'https://github.com/anterox42',
    handle: 'anterox42',
  },
  about: [
    'I am a senior engineer rooted in the frontend. React, TypeScript and JavaScript are my core, and I have delivered projects ranging from single-page apps to enterprise systems.',
    'I work across the stack with Node.js when a feature needs it. I have led features and mentored junior developers, and my background also includes a business degree.',
  ],
  experience: [
    {
      company: 'BitStudios',
      period: '2023 to present',
      domain: 'Real estate e-commerce',
      points: [
        'Led frontend development (React/Angular) for a major real estate platform: an SEO-driven, high-performance public site plus complex, data-heavy private dashboards.',
        'Improved page load speed by 40%. Organic traffic doubled.',
        'Engineered advanced, customizable UI components: interactive financial tables, drag-and-drop, WYSIWYG editors, Google Maps integrations.',
      ],
      stats: [
        { value: '40%', label: 'faster page loads' },
        { value: '2x', label: 'organic traffic' },
      ],
    },
    {
      company: 'GlobalLogic',
      period: '2021 to 2023',
      domain: 'Media CRM',
      points: [
        'Drove frontend development for an enterprise media CRM on a micro-frontend and BFF architecture.',
        'Feature Lead for a core CRM module: designed a system for custom form templates from initial design through deployment.',
      ],
    },
    {
      company: 'DeepX',
      period: '2019 to 2021',
      domain: 'Dashboards for AI',
      points: [
        'Built multiple full-stack applications (React/Express.js) for high-performance multimedia and real-time data processing.',
        'Integrated TensorFlow.js to deliver computer vision features, including AI-driven visual content augmentation and video streaming.',
      ],
    },
    {
      company: 'WeDevelop',
      period: '2018 to 2019',
      domain: 'Finance and other',
      points: [
        'Helped build features for a data-heavy financial application with React and Redux.',
        'Delivered fast, responsive websites from scratch with Next.js and CSS frameworks.',
      ],
    },
  ],
  skills: [
    {
      title: 'Frontend',
      items: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Redux', 'Angular', 'RxJS', 'CSS', 'SCSS'],
    },
    {
      title: 'Backend and APIs',
      items: ['Node.js', 'Express', 'NestJS', 'REST', 'GraphQL'],
    },
    {
      title: 'Tooling',
      items: ['CI/CD', 'Docker', 'Testing'],
    },
    {
      title: 'Practices',
      items: ['Accessibility', 'i18n', 'SEO', 'Performance'],
    },
  ],
  education: [
    {
      degree: 'Master of Software Engineering',
      school: 'American University Kyiv',
      period: '2022 to 2023',
    },
    {
      degree: 'Bachelor of Business Administration',
      school: 'Savonia UAS',
      period: '2015 to 2018',
    },
  ],
  languages: [
    { name: 'Ukrainian', level: 'Native' },
    { name: 'English', level: 'Advanced, C1' },
  ],
  contactLine: 'If you want to talk about a product or an idea, write to me.',
};
