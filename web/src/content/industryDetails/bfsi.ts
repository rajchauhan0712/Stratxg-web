import type { IndustryDetail } from './types'

export const bfsi: IndustryDetail = {
  slug: 'bfsi',
  cardId: 'bfsi',
  crumb: 'Banking, Financial Services & Insurance',
  seo: {
    title: 'BFSI Consulting: NBFC, Insurance, Banking & Fintech | StratXG',
    description:
      'StratXG helps NBFCs, insurers, TPAs, banks and fintechs digitise lending and claims, strengthen governance and run leaner operations, combining financial-services consulting with technology delivery.',
  },
  hero: {
    eyebrow: 'BFSI · NBFC · Insurance · Fintech',
    title: 'Faster service, sharper risk control, compliance built in',
    lead: 'We help NBFCs, insurers, TPAs, banks and fintechs digitise lending and claims, strengthen governance and run leaner operations, combining financial-services consulting with technology delivery.',
    background: '/images/bg/03.jpg',
    primary: { label: 'Book a BFSI operations diagnostic', to: '/contact' },
    secondary: { label: 'See solutions by segment', to: '#segments' },
    extra: {
      type: 'jump',
      items: [
        { label: 'NBFCs & Lenders', href: '#nbfc' },
        { label: 'Insurance & TPAs', href: '#insurance' },
        { label: 'Banks & Co-operatives', href: '#banks' },
        { label: 'Fintech & Payments', href: '#fintech' },
      ],
    },
  },
  sections: [
    {
      eyebrow: 'The challenge',
      title: 'What financial-services leaders are solving for',
      lead: 'Customers expect instant, digital service. Regulators expect tighter control. Margins depend on doing both efficiently.',
      blocks: [
        {
          type: 'cards',
          variant: 'bar',
          cols: 3,
          items: [
            { title: 'Slow, manual processing', body: 'Loan applications, policies and claims move through paper, email and repeated data entry.' },
            { title: 'Rising regulatory burden', body: 'RBI and IRDAI requirements on KYC, digital lending, reporting and IT governance keep growing.' },
            { title: 'Collections and portfolio quality', body: 'Early warning, follow-up and recovery depend on fragmented field effort.' },
            { title: 'Fraud and cyber risk', body: 'Digital channels widen exposure to identity fraud, claim leakage and cyber attacks.' },
            { title: 'Legacy systems and siloed data', body: "Core systems don't talk to each other, so there is no single view of customer or risk." },
            { title: 'Revenue leakage', body: 'Missed fees, mispriced products and settlement errors quietly erode margins.' },
          ],
        },
      ],
    },
    {
      id: 'segments',
      tone: 'soft',
      eyebrow: 'Solutions by segment',
      title: 'Built around how each business works',
      blocks: [
        {
          type: 'tabs',
          items: [
            {
              id: 'nbfc',
              label: 'NBFCs & Lenders',
              tag: 'NBFC & lending',
              title: 'Digital lending, from application to closure',
              body: 'We help NBFCs, microfinance institutions and housing finance companies lend faster, collect better and stay inspection-ready.',
              quote: 'The goal is quicker disbursals, a healthier book and a full audit trail behind every loan decision.',
              items: [
                { title: 'Customer onboarding & origination', body: 'Digital applications, eKYC, document collection and faster credit decisions, on mobile and in branches.' },
                { title: 'Loan management & servicing', body: 'Disbursement, repayment schedules, statements and customer self-service through apps and portals.' },
                { title: 'Collections & recovery', body: 'Field collection apps, early-warning analytics, follow-up workflows and recovery dashboards.' },
                { title: 'Branch & field productivity', body: 'Lean process redesign, standard work and performance tracking across branches and field teams.' },
                { title: 'Risk, compliance & reporting', body: 'Process controls, internal audit, regulatory reporting support and IT governance aligned to RBI expectations.' },
                { title: 'Partner & channel integration', body: 'APIs that connect lending partners, DSAs, payment gateways and credit bureaus.' },
              ],
            },
            {
              id: 'insurance',
              label: 'Insurance & TPAs',
              tag: 'Insurance & TPA',
              title: 'Policies sold faster, claims settled sooner',
              body: 'We support insurers, TPAs and brokers across distribution, policy servicing and claims, with better experiences for customers, hospitals and partners.',
              quote: 'The goal is fewer touchpoints per claim, faster settlement and less leakage.',
              items: [
                { title: 'Point of sale & distribution', body: 'Digital journeys for agents, brokers and direct customers, from quote to issuance.' },
                { title: 'Customer support', body: 'Omnichannel service desks, self-service portals and faster query resolution.' },
                { title: 'Claims processing', body: 'Digital intake, document workflows and hospital and provider integration, with faster adjudication.' },
                { title: 'Renewals & settlements', body: 'Automated renewal reminders, persistency tracking and accurate settlements.' },
                { title: 'Member & hospital apps', body: 'Modern mobile apps and portals that work on top of your existing core systems and APIs.' },
                { title: 'Fraud & leakage analytics', body: 'Pattern detection to flag suspicious claims and prevent revenue leakage.' },
              ],
            },
            {
              id: 'banks',
              label: 'Banks & Co-operatives',
              tag: 'Banks & co-operatives',
              title: 'Modern journeys on trusted foundations',
              body: 'We help banks and co-operative banks modernise customer journeys and back-office operations without putting core stability at risk.',
              quote: 'The goal is a better customer experience, lower cost to serve and stronger controls.',
              items: [
                { title: 'Process re-engineering', body: 'Lean Six Sigma programs for account opening, lending and service requests.' },
                { title: 'Digital customer journeys', body: 'Mobile and web experiences for onboarding, servicing and payments.' },
                { title: 'Core modernisation & integration', body: 'API layers, middleware and phased migration from legacy systems.' },
                { title: 'Revenue assurance & audit', body: 'Fee leakage reviews, reconciliation and digital internal audit.' },
              ],
            },
            {
              id: 'fintech',
              label: 'Fintech & Payments',
              tag: 'Fintech & payments',
              title: 'Build, secure and scale your platform',
              body: 'We act as an engineering and advisory partner to fintechs and payment businesses, from first release to scale.',
              quote: 'The goal is to ship faster, stay compliant and scale without rebuilding.',
              items: [
                { title: 'Product engineering', body: 'Apps, web platforms and APIs built with agile, CI/CD and microservices.' },
                { title: 'Digital payments', body: 'Payment gateway, UPI and wallet integrations with reconciliation built in.' },
                { title: 'Security & compliance', body: 'Infosec-first engineering, ISO 27001-aligned controls and cyber security reviews.' },
                { title: 'Scale & application management', body: 'Performance hardening, monitoring and ongoing support as you grow.' },
              ],
            },
          ],
        },
      ],
    },
    {
      tone: 'dark',
      eyebrow: 'Our BFSI transformation framework',
      title: 'We transform the whole operation, not just one process',
      lead: 'Lasting change in financial services needs the front line, the back office and the control functions to move together. We work across all three.',
      blocks: [
        {
          type: 'framework',
          items: [
            {
              label: 'Layer 1',
              title: 'Core business operations',
              items: [
                { title: 'Point of sale', body: 'Onboarding, origination and issuance' },
                { title: 'Customer support', body: 'Service requests and query resolution' },
                { title: 'Claims & loan processing', body: 'Adjudication, disbursal and servicing' },
                { title: 'Renewals & settlements', body: 'Persistency, collections and closure' },
              ],
            },
            {
              label: 'Layer 2',
              title: 'Shared services',
              items: [
                { title: 'Human resources', body: 'Hiring, onboarding and capability building' },
                { title: 'Finance', body: 'Accounting, reconciliation and reporting' },
                { title: 'Supply chain', body: 'Procurement, vendors and outsourcing' },
                { title: 'Information technology', body: 'Applications, infrastructure and security' },
              ],
            },
            {
              label: 'Layer 3',
              title: 'Compliance & regulatory',
              items: [
                { title: 'Revenue assurance', body: 'Leakage detection and recovery' },
                { title: 'Internal audit', body: 'Risk-based, digital audit programs' },
                { title: 'Brand management', body: 'Fair conduct and customer trust' },
                { title: 'Risk & compliance', body: 'Controls, monitoring and regulatory readiness' },
              ],
            },
          ],
        },
      ],
    },
    {
      eyebrow: 'How we deliver',
      title: 'Consulting and technology, working together',
      blocks: [
        {
          type: 'cards',
          variant: 'icon',
          cols: 4,
          items: [
            { icon: 'activity', title: 'Process excellence', body: 'We redesign how work flows before we automate it.', list: ['Lean Six Sigma programs', 'Turnaround-time and quality improvement', 'Standard operating procedures'] },
            { icon: 'cpu', title: 'Digital & automation', body: 'We build the platforms and automations that remove manual work.', list: ['Apps, portals and APIs', 'RPA and AI-based document processing', 'Analytics and management dashboards'] },
            { icon: 'shield', title: 'Governance & risk', body: 'We build controls and audit into everyday operations.', list: ['Digital internal audit with Audit.ai', 'Risk and control frameworks', 'Information security and business continuity'] },
            { icon: 'graduation', title: 'People & capability', body: 'We make sure teams can sustain the change.', list: ['Compliance and product training on LearnXG', 'Sales and customer-service capability', 'Change management'] },
          ],
        },
      ],
    },
    {
      tone: 'soft',
      blocks: [
        {
          type: 'columns',
          items: [
            {
              eyebrow: 'What clients gain',
              title: 'Measurable improvement across the business',
              blocks: [
                {
                  type: 'cards',
                  variant: 'left',
                  cols: 2,
                  items: [
                    { title: 'Faster turnaround', body: 'Shorter time to disburse, issue and settle' },
                    { title: 'Lower cost to serve', body: 'Less manual work and rework' },
                    { title: 'Inspection-ready', body: 'Clear controls and a full audit trail' },
                    { title: 'Healthier portfolios', body: 'Earlier warnings and better collections' },
                    { title: 'Less leakage', body: 'Revenue and claims protected' },
                    { title: 'Happier customers', body: 'Digital, self-service journeys' },
                  ],
                },
              ],
            },
            {
              eyebrow: 'Domain advisors',
              title: 'Guided by BFSI experience',
              body: 'Our advisory council brings hands-on banking, payments and risk expertise to every BFSI engagement.',
              blocks: [
                {
                  type: 'people',
                  items: [
                    { initials: 'PP', name: 'Prashanth Pereira', role: 'Advisor, Business Strategy & Banking' },
                    { initials: 'AB', name: 'Anil Bhavshetty', role: 'Global Advisor, Digital Payments, Cyber Security, Risk & Compliance' },
                  ],
                  link: { label: 'Meet all our advisors', to: '/advisors' },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  cta: {
    title: 'Ready to modernise your financial-services operations?',
    body: "Start with an operations diagnostic. We'll map your lending, claims or service processes, find the delays and control gaps, and show you where digital will pay back fastest.",
    primary: { label: 'Book a BFSI diagnostic', to: '/contact' },
    secondary: { label: 'Our technology capabilities', to: '/technology' },
  },
}
