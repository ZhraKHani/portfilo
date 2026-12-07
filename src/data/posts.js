/* ----------------------------------------------------------------------------
   Journal / blog posts.
   This is the collection the future PHP admin panel will manage (CRUD).
   Keep the shape stable: { id, title, excerpt, category, date, readTime, href }.
   -------------------------------------------------------------------------- */

export const posts = [
  {
    id: 'design-tokens-at-scale',
    title: 'Design tokens at scale: one source, every surface',
    excerpt:
      'How we structure token pipelines so a single change propagates cleanly to web, iOS and internal tooling.',
    category: 'Systems',
    date: '2026-08-14',
    readTime: '7 min',
    href: '#',
  },
  {
    id: 'performance-budgets',
    title: 'Shipping under a 90kb budget without losing the motion',
    excerpt:
      'A practical look at how we keep rich, animated interfaces fast on real devices and slow networks.',
    category: 'Engineering',
    date: '2026-07-02',
    readTime: '9 min',
    href: '#',
  },
  {
    id: 'industrial-web-aesthetic',
    title: 'The industrial web: designing interfaces that feel engineered',
    excerpt:
      'Notes on typography, grids and restraint — and why technical honesty reads as premium.',
    category: 'Design',
    date: '2026-05-28',
    readTime: '6 min',
    href: '#',
  },
];
