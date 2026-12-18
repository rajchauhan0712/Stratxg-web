import type { IndustryDetail } from './types'

export const utilities: IndustryDetail = {
  slug: 'utilities',
  cardId: 'utility',
  crumb: 'Utilities',
  seo: {
    title: 'Utilities Consulting: Revenue Cycle, Metering & Field Operations | StratXG',
    description:
      'StratXG helps water, power, gas and waste utilities stop revenue leakage, automate meter-to-cash, modernise customer service and run field operations digitally.',
  },
  hero: {
    eyebrow: 'Utilities: Water, Power & Gas',
    title: 'Every connection billed. Every rupee collected. Every customer served.',
    lead: 'We help utilities stop revenue leakage, modernise customer service and run field operations digitally, with automated meter-to-cash processes and consulting built for essential services.',
    background: '/images/bg/03.jpg',
    primary: { label: 'Book a revenue assurance review', to: '/contact' },
    secondary: { label: 'See revenue cycle management', to: '#rcm' },
    extra: {
      type: 'icons',
      items: [
        { label: 'Water & wastewater', icon: 'droplet' },
        { label: 'Power distribution', icon: 'zap' },
        { label: 'City gas', icon: 'flame' },
        { label: 'Waste services', icon: 'trash' },
      ],
    },
  },
  sections: [
    {
      eyebrow: 'The challenge',
      title: 'Essential services, under pressure',
      lead: 'Utilities must deliver reliably to every household while recovering the cost of doing so. Problems with customer data, revenue management and metering infrastructure stand in the way.',
      blocks: [
        {
          type: 'cards',
          variant: 'bar',
          cols: 3,
          items: [
            { title: 'Metering gaps', body: 'Faulty, bypassed or unread meters mean supply that is never billed.' },
            { title: 'Billing errors and leakage', body: 'Inaccurate bills, missed connections and disputes erode revenue.' },
            { title: 'Slow, fragmented collections', body: "Payments arrive through many channels that don't reconcile." },
            { title: 'Customer dissatisfaction', body: 'Complaints, long queues and slow responses hurt trust.' },
            { title: 'Paper-based field operations', body: 'Inspections, maintenance and new connections run on paper.' },
            { title: 'Outdated network records', body: 'Constant moves, additions, changes and deletions leave asset and consumer data out of date.' },
          ],
        },
      ],
    },
    {
      id: 'rcm',
      tone: 'dark',
      blocks: [
        {
          type: 'feature',
          intro: {
            eyebrow: 'Revenue cycle management',
            title: 'Automate and monitor meter-to-cash',
            lead: 'For every utility, the order-to-cash process is the main source of revenue. We believe revenue cycle management works best when the key business processes are automated and monitored end to end.',
            paragraphs: [
              'Our solutions help utilities supplying water, waste, power and gas services run that process efficiently, improving reliability, efficiency and return on assets.',
            ],
          },
          aside: {
            type: 'cards',
            variant: 'left',
            cols: 1,
            items: [
              { tag: 'Option 1', title: 'Implement our platform', body: 'Deploy our meter-to-cash workflows and collection tools in your own operations.' },
              { tag: 'Option 2', title: 'Managed order-to-cash services', body: 'Outsource your business support systems to us, for local and international utilities, with minimal capital expenditure.' },
            ],
          },
        },
        {
          type: 'steps',
          items: [
            { title: 'Connect', body: 'New connections and consumer onboarding' },
            { title: 'Meter', body: 'Manual, AMR and smart meter reading' },
            { title: 'Bill', body: 'Accurate, on-time billing for every tariff' },
            { title: 'Collect', body: 'Every payment channel, reconciled' },
            { title: 'Resolve', body: 'Complaints, disputes and service requests' },
            { title: 'Assure', body: 'Revenue assurance and leakage analytics' },
          ],
        },
      ],
    },
    {
      eyebrow: 'Our platform',
      title: 'Three applications that run the revenue cycle',
      blocks: [
        {
          type: 'cards',
          variant: 'icon',
          cols: 3,
          items: [
            {
              icon: 'grid',
              title: 'StratXG Workflow Manager',
              body: 'The back-office engine that automates and monitors each step from connection to collection.',
              list: ['Configurable workflows and approvals', 'Service-level tracking and escalations', 'Dashboards for management'],
            },
            {
              icon: 'phone',
              title: 'StratXG Workflow Mobile',
              body: 'The field app for meter readers, inspectors and maintenance crews.',
              list: ['Meter reading and inspections with photos', 'Work orders and new-connection surveys', 'Location-tagged field records'],
            },
            {
              icon: 'card',
              title: 'Unified Collections Gateway',
              body: 'One gateway for every way customers pay, reconciled automatically.',
              list: ['Counters, agents, online and digital payments', 'Automatic reconciliation and receipts', 'Real-time collection reporting'],
            },
          ],
        },
        {
          type: 'info',
          title: 'Built for regulators too',
          items: [
            'Together, these applications let regulatory bodies measure the combined compliance performance of the utilities they oversee.',
          ],
        },
      ],
    },
    {
      tone: 'soft',
      eyebrow: 'Utility digital solutions',
      title: 'Digital solutions across the whole utility',
      lead: 'Beyond the revenue cycle, we digitise and improve every major function of a utility.',
      blocks: [
        {
          type: 'cards',
          variant: 'top',
          cols: 4,
          items: [
            { tag: 'Customer', title: 'Customer & commercial', list: ['Customer care', 'Commercial operations', 'Customer segmentation', 'Corporate communications'] },
            { tag: 'Operations', title: 'Network & field', list: ['Operations and maintenance', 'Project inspection and quality assurance', 'Energy management and revenue assurance'] },
            { tag: 'Finance', title: 'Finance & governance', list: ['Finance and accounts', 'Vendor finance', 'Audit and compliance'] },
            { tag: 'Enablers', title: 'People & technology', list: ['Human resources', 'Information and communication technology'] },
          ],
        },
      ],
    },
    {
      eyebrow: 'Networks & programs',
      title: 'Know your network. Deliver your programs.',
      blocks: [
        {
          type: 'split',
          items: [
            {
              tag: 'Geospatial',
              title: 'GIS mapping & consumer indexing',
              body: 'Mapping consumers and assets is hard when connections are constantly moved, added, changed and deleted across the meter-to-cash cycle. With our geospatial partner, we keep network and consumer data accurate.',
              list: [
                'GIS mapping of pipelines, feeders and assets',
                'Consumer indexing linked to meters and accounts',
                'Tracking of changes to every connection',
                'Water data and efficiency support for conservation programs',
              ],
            },
            {
              tag: 'Program management',
              title: 'Digital PMO for utility programs',
              body: 'Large water, power and gas programs span many districts, contractors and funding sources. Our Digital PMO gives every level of management one live view of progress.',
              list: [
                'District- and scheme-level progress dashboards',
                'Role-based data entry for field and office teams',
                'Contractor, cost and schedule tracking',
                'Quality inspections and audit trails',
              ],
              link: { label: 'Infrastructure & PMO', to: '/industries/infra' },
            },
          ],
        },
      ],
    },
    {
      tone: 'dark',
      eyebrow: 'What utilities gain',
      title: 'Reliability, efficiency and return on assets',
      blocks: [
        {
          type: 'cards',
          variant: 'top',
          cols: 4,
          items: [
            { title: 'Higher billing efficiency', body: 'More connections metered and billed correctly.' },
            { title: 'Faster collections', body: 'Every channel reconciled, with fewer dues outstanding.' },
            { title: 'Less leakage', body: 'Revenue losses found and recovered.' },
            { title: 'Happier consumers', body: 'Quicker connections and complaint resolution.' },
          ],
        },
      ],
    },
    {
      eyebrow: 'Who we work with',
      title: 'Partners to essential-service providers',
      blocks: [
        {
          type: 'cards',
          variant: 'plain',
          cols: 5,
          items: [
            { title: 'Power distribution companies', body: 'Metering, billing and loss reduction' },
            { title: 'Water boards & city bodies', body: 'Water supply, sewerage and customer service' },
            { title: 'City gas distributors', body: 'Connections, metering and collections' },
            { title: 'Waste service providers', body: 'Service billing and field operations' },
            { title: 'Regulators', body: 'Sector-wide compliance monitoring' },
          ],
        },
        {
          type: 'people',
          body: 'Our utilities advisor brings sector experience to every engagement.',
          items: [{ initials: 'PS', name: 'Pankaj Sharma', role: 'Advisor, Utility Solutions' }],
          link: { label: 'Meet our advisors', to: '/advisors' },
        },
      ],
    },
  ],
  cta: {
    title: 'Find out where your revenue is leaking',
    body: "Start with a revenue assurance review. We'll map your meter-to-cash process, size the leakage and show you the fastest way to recover it.",
    primary: { label: 'Book a revenue assurance review', to: '/contact' },
    secondary: { label: 'Request a platform demo', to: '/contact' },
  },
}
