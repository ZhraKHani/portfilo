/* ----------------------------------------------------------------------------
   Working process — rendered as a technical, numbered timeline.
   -------------------------------------------------------------------------- */

export const process = [
  {
    id: 'discover',
    phase: 'Phase 01',
    title: 'Discovery & Blueprint',
    body:
      'We map the problem space, constraints and metrics that define success — then produce a blueprint everyone signs off on.',
    deliverables: ['Audit', 'Requirements', 'Roadmap'],
  },
  {
    id: 'design',
    phase: 'Phase 02',
    title: 'Design & System',
    body:
      'Interface and identity are designed together, backed by a token system so the build stays consistent at any scale.',
    deliverables: ['Design system', 'High-fidelity UI', 'Prototype'],
  },
  {
    id: 'build',
    phase: 'Phase 03',
    title: 'Engineering',
    body:
      'We build production front-ends with performance budgets, accessibility checks and motion baked in from day one.',
    deliverables: ['Component library', 'Integration', 'QA'],
  },
  {
    id: 'launch',
    phase: 'Phase 04',
    title: 'Launch & Iterate',
    body:
      'We ship, measure against the metrics we set, and iterate — leaving you with documentation and a system you own.',
    deliverables: ['Launch', 'Analytics', 'Handover'],
  },
];
