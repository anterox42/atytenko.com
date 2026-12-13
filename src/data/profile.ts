export interface Focus {
  icon: 'message-square-text' | 'chart-column' | 'workflow';
  title: string;
  text: string;
}

export interface Job {
  company: string;
  period: string;
  domain: string;
  art: 'estate' | 'forms' | 'vision' | 'finance';
  points: string[];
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
  now: Focus[];
  experience: Job[];
  skills: SkillGroup[];
  education: Degree[];
  languages: Language[];
  contactLine: string;
}

export const profile: Profile = {
  name: 'Andrii Tytenko',
  headline: 'Senior product engineer, frontend and AI',
  location: 'Spain',
  countryCode: 'ES',
  siteUrl: 'https://atytenko.com',
  description:
    'Andrii Tytenko, senior product engineer in Spain. Public sites and dashboards in React and TypeScript, AI chat and analysis, agent orchestration.',
  pitch:
    'I build public sites and data-heavy dashboards with React and TypeScript. Now I build AI into a product: a chat bot and AI analysis. I also orchestrate AI agents.',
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
    'I am a senior frontend engineer. Since 2018 I have worked on a financial app, dashboards for AI, a media CRM, and a real estate platform.',
    'I work across the stack with Node.js when a feature needs it. I have led features from first design to deployment and mentored junior developers.',
  ],
  now: [
    { icon: 'message-square-text', title: 'AI chat', text: 'A text chat with an AI bot, inside the product.' },
    { icon: 'chart-column', title: 'AI analysis', text: 'Analysis written by AI, inside the same product.' },
    { icon: 'workflow', title: 'Software factory', text: 'AI agents that work together to build software.' },
  ],
  experience: [
    {
      company: 'BitStudios',
      period: '2023 to present',
      domain: 'Real estate e-commerce',
      art: 'estate',
      points: [
        'Led frontend development in React and Angular: a public site built for search, plus data-heavy private dashboards.',
        'Built configurable UI: interactive financial tables, drag-and-drop, WYSIWYG editors, Google Maps.',
        'Now building AI into the product: a text chat with an AI bot and AI analysis.',
      ],
    },
    {
      company: 'GlobalLogic',
      period: '2021 to 2023',
      domain: 'Enterprise media CRM',
      art: 'forms',
      points: [
        'Worked on the frontend of an enterprise media CRM built on micro-frontends and a backend-for-frontend layer.',
        'Led a core CRM module, a system for custom form templates, from first design to deployment.',
      ],
    },
    {
      company: 'DeepX',
      period: '2019 to 2021',
      domain: 'Dashboards for AI',
      art: 'vision',
      points: [
        'Built full-stack apps with React and Express.js for multimedia and real-time data processing.',
        'Added computer vision with TensorFlow.js for visual content augmentation and video streaming.',
      ],
    },
    {
      company: 'WeDevelop',
      period: '2018 to 2019',
      domain: 'Finance and websites',
      art: 'finance',
      points: [
        'Built features for a data-heavy financial app with React and Redux.',
        'Built fast, responsive websites from scratch with Next.js.',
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
      title: 'AI',
      items: ['AI chat', 'AI analysis', 'Agent orchestration', 'TensorFlow.js', 'Computer vision'],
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
  contactLine: 'Write to me about a product or an idea.',
};
