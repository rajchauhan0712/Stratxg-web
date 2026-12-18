import type { IndustryDetail } from './types'

export const infra: IndustryDetail = {
  slug: 'infra',
  cardId: 'infra',
  crumb: 'Infrastructure & EPC',
  seo: {
    title: 'Infrastructure & EPC Consulting and Digital Solutions | StratXG',
    description:
      'StratXG helps project owners, EPC contractors and PMCs deliver capital projects on time and on budget, with project management consulting, Digital PMO, smart procurement, document management and site safety.',
  },
  hero: {
    eyebrow: 'Infrastructure & EPC',
    title: 'From project bidding to project completion',
    lead: 'We help project owners, EPC contractors and PMCs deliver capital projects on time, on budget and safely, through expert project management consulting backed by digital control.',
    background: '/images/bg/02.jpg',
    primary: { label: 'Request a project health check', to: '/contact' },
    secondary: { label: 'Explore our solutions', to: '#solutions' },
  },
  sections: [
    {
      eyebrow: 'The challenge',
      title: 'Where capital projects lose value',
      lead: 'Infrastructure projects involve many contractors, vendors, approvals and funders. Without one view of the project, small slippages grow into large overruns.',
      blocks: [
        {
          type: 'cards',
          variant: 'bar',
          cols: 3,
          items: [
            { title: 'Schedule slippage', body: 'Critical-path delays surface too late to recover.' },
            { title: 'Cost overruns', body: 'Budgets, change orders and actual costs are tracked in different places.' },
            { title: 'Scattered information', body: 'Drawings, approvals and correspondence sit in email and on local drives.' },
            { title: 'Opaque procurement', body: 'Vendor selection is slow, hard to audit and open to disputes.' },
            { title: 'Partner performance', body: "Contractor and vendor delivery isn't measured consistently." },
            { title: 'Site safety and compliance', body: 'Incidents, emergencies and audits are handled reactively, often on paper.' },
          ],
        },
      ],
    },
    {
      tone: 'soft',
      eyebrow: 'End-to-end support',
      title: 'With you across the project lifecycle',
      blocks: [
        {
          type: 'steps',
          items: [
            { title: 'Bid & procure', list: ['Bid strategy and estimation', 'Transparent digital tendering', 'Vendor evaluation and onboarding'] },
            { title: 'Plan & mobilise', list: ['Process and standards design', 'Baseline schedule and budget', 'Digital PMO and document workspace setup'] },
            { title: 'Execute & monitor', list: ['Critical-path and cost tracking', 'Command-centre monitoring', 'Site safety and emergency response'] },
            { title: 'Commission & close', list: ['Risk, compliance and audit closure', 'Partner performance review', 'Handover records and lessons learned'] },
          ],
        },
      ],
    },
    {
      id: 'solutions',
      eyebrow: 'Our solutions',
      title: 'Consulting and digital solutions for EPC',
      blocks: [
        {
          type: 'rows',
          items: [
            {
              num: '01 · Consulting',
              title: 'Project Management Consulting & Digital PMO',
              paragraphs: [
                'Our project management consultants bring structure, governance and real-time visibility to every phase of delivery, from mobilisation to handover.',
                'Our Digital PMO platform gives leadership, funders and site teams one shared view of schedule, cost, risk and performance.',
              ],
              chips: ['Digital PMO', 'Earned Value Management', 'Command Centre'],
              aside: {
                type: 'checks',
                items: [
                  'End-to-end project management',
                  'Unified dashboards for critical-path project tracking',
                  'Command centre for real-time monitoring',
                  'Process and standards design and development',
                  'Advice on partner and vendor selection and onboarding',
                  'Partner performance tracking',
                  'Risk, compliance and audit management',
                  'Budget, cost and schedule monitoring',
                ],
              },
            },
            {
              num: '02 · Digital procurement',
              title: 'Smart EPC Procurement',
              paragraphs: [
                'A procurement solution built on blockchain and machine learning that makes tendering faster, fairer and fully auditable.',
                "Every bid and decision is recorded so it can't be altered, and machine learning helps teams evaluate vendors and benchmark prices before awarding contracts.",
              ],
              chips: ['Blockchain', 'Machine Learning', 'e-Tendering'],
              aside: {
                type: 'checks',
                items: [
                  'Tamper-proof records of bids, evaluations and awards',
                  'Data-driven vendor evaluation and scoring',
                  'Price benchmarking to spot outlier bids',
                  'Faster approval cycles with a full audit trail',
                ],
              },
            },
            {
              num: '03 · Collaboration',
              title: 'Project Document Management System',
              paragraphs: [
                'One secure workspace that brings all your stakeholders together and links every workflow and document into a single process. The result is faster, more cost-effective project delivery.',
                "It runs as a SaaS platform on Microsoft Azure and follows Microsoft's security policies, with protection at every layer of the architecture.",
              ],
              chips: ['Microsoft Azure', 'SaaS', 'Two-factor authentication'],
              aside: {
                type: 'layers',
                items: [
                  { label: 'Application', body: 'Access controls, Active Directory login sync and two-factor authentication' },
                  { label: 'Database', body: 'Encryption of data at rest' },
                  { label: 'Vault', body: 'File-level encryption' },
                  { label: 'Web', body: 'HTTPS for data in motion' },
                ],
                note: 'Four layers of security, from the application through to data in transit.',
              },
            },
            {
              num: '04 · Safety',
              title: 'Crisis Control & Employee Safety (SOS)',
              paragraphs: [
                'Infrastructure sites are high-risk places to work. Our safety platform lets workers raise an alarm instantly and lets managers coordinate the response in real time.',
                'It works alongside BSafe.ai, our AI-driven EHS platform, for permits, incidents and safety audits across every site.',
              ],
              chips: ['BSafe.ai', 'SOS Alerts', 'Permit-to-Work'],
              aside: {
                type: 'checks',
                items: [
                  'One-tap SOS alerts from the field, with location',
                  'Instant notification and escalation to response teams',
                  'Incident reporting, investigation and corrective actions',
                  'Digital permit-to-work and safety inspections',
                ],
              },
            },
          ],
        },
      ],
    },
    {
      tone: 'dark',
      eyebrow: 'What clients gain',
      title: 'Control, transparency and safer sites',
      lead: 'Our engagements combine consulting discipline with digital tools, so the improvements last beyond the project.',
      blocks: [
        {
          type: 'cards',
          variant: 'top',
          cols: 5,
          items: [
            { title: 'Schedule certainty', body: 'Early warning on critical-path risks, with time to act.' },
            { title: 'Cost control', body: 'Budgets, commitments and actuals in one view.' },
            { title: 'One source of truth', body: 'Every stakeholder works from the same documents and data.' },
            { title: 'Audit-ready governance', body: 'A traceable record for management, funders and regulators.' },
            { title: 'Safer workforce', body: 'Faster emergency response and fewer incidents.' },
          ],
        },
      ],
    },
    {
      eyebrow: 'Who we work with',
      title: 'Built for every party on the project',
      blocks: [
        {
          type: 'cards',
          variant: 'plain',
          cols: 4,
          items: [
            { title: 'Project owners & developers', body: 'Oversight across contractors and portfolios, with clear accountability.' },
            { title: 'EPC contractors', body: 'Better margins through tighter procurement, scheduling and site control.' },
            { title: 'PMC & consulting firms', body: 'Digital tools that strengthen your supervision and reporting.' },
            { title: 'Government & funded programs', body: 'Governance and reporting for road, hydro, water and urban infrastructure programs.' },
          ],
        },
      ],
    },
  ],
  cta: {
    title: 'Planning or running a capital project?',
    body: "Start with a project health check. We'll review your schedule, cost, procurement and safety controls and show you where value is at risk.",
    primary: { label: 'Talk to our infrastructure team', to: '/contact' },
  },
}
