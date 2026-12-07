/* ----------------------------------------------------------------------------
   Global site content — identity, navigation, hero, contact & socials.
   Sourced from content/test.pdf (Zahra Khani résumé).
   -------------------------------------------------------------------------- */

export const site = {
  brand: 'Zahra Khani',
  brandMark: 'ZK',
  tagline: 'Front-End Developer',
  location: 'Iran',
  timezone: 'IRST',
  status: 'Open to opportunities',
  email: 'Email',
  phone: '+98 933 624 0910',
};

export const nav = [
  { id: 'summary', label: 'Summary', href: '#summary', index: '01' },
  { id: 'skills', label: 'Skills', href: '#skills', index: '02' },
  { id: 'experience', label: 'Experience', href: '#experience', index: '03' },
  { id: 'projects', label: 'Projects', href: '#projects', index: '04' },
  { id: 'education', label: 'Education', href: '#education', index: '05' },
  { id: 'languages', label: 'Languages', href: '#languages', index: '06' },
  { id: 'contact', label: 'Contact', href: '#contact', index: '07' },
];

export const hero = {
  eyebrow: 'Front-End Developer',
  headline: ['Zahra', 'Khani'],
  accentWord: 'Khani',
  lead:
    'Front-End Developer with 2+ years of experience in website development and design — building responsive interfaces with React.js, JavaScript, and WordPress.',
  ctaPrimary: { label: 'View projects', href: '#projects' },
  ctaSecondary: { label: 'Get in touch', href: '#contact' },
  hud: [
    { k: 'Experience', v: '2+' },
    { k: 'Focus', v: 'React.js' },
    { k: 'Also', v: 'WordPress' },
  ],
};

export const marquee = [
  'JavaScript',
  'React.js',
  'HTML5',
  'CSS3',
  'Bootstrap',
  'WordPress',
  'Elementor',
  'Figma',
  'Git',
  'Responsive Design',
];

export const socials = [
  { label: 'LinkedIn', handle: 'LinkedIn', href: '#' },
  { label: 'GitHub', handle: 'GitHub', href: '#' },
];
