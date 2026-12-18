import type { IndustryDetail } from './types'

export const technology: IndustryDetail = {
  slug: 'technology',
  crumb: 'Technology & Digital Transformation',
  seo: {
    title: 'Technology-Led Digital Transformation, AI & Application Modernisation | StratXG',
    description:
      'StratXG assesses your IT estate, charts a future-ready roadmap and builds the software, AI and cloud platforms to deliver it, then stays on through application management. Infosec-first and ISO 27001-aligned.',
  },
  hero: {
    eyebrow: 'Technology-led digital transformation',
    title: 'Modernise what you run. Build what comes next.',
    lead: 'We assess your IT estate, chart a future-ready roadmap and build the software, AI and cloud platforms to deliver it. Then we stay on through application management. AI-powered by design, with people kept in the loop and security by default.',
    background: '/images/bg/02.jpg',
    primary: { label: 'Book a technology assessment', to: '/contact' },
    secondary: { label: 'Visit StratXG Digital', to: 'https://www.stratxgdigital.com' },
    extra: {
      type: 'stats',
      pills: ['Enterprise delivery', 'Infosec-first engineering', 'Application management', 'ISO 27001-aligned'],
      items: [
        { value: '2019', label: 'Technology practice founded' },
        { value: '20+', label: 'Projects delivered' },
        { value: '80+', label: 'Clients' },
        { value: '15', label: 'Industry awards' },
      ],
    },
  },
  sections: [
    {
      eyebrow: 'Why StratXG',
      title: 'One partner from inception to application management',
      lead: "Technology alone doesn't transform a business. We start with the business outcome, combine consulting with engineering, and stay accountable after go-live.",
      blocks: [
        {
          type: 'cards',
          variant: 'top',
          cols: 3,
          items: [
            { tag: 'Business first', title: 'Consulting-led roadmaps', body: 'Every build starts from business requirements and a clear IT strategy, not from a technology stack.' },
            { tag: 'Innovative technology', title: 'Future-ready solutions', body: 'AI, cloud, IoT, AR/VR and UI/UX, engineered for scale, performance and security.' },
            { tag: 'Agile delivery', title: 'Quality, speed, reliability', body: 'Agile, CI/CD, microservices and Lean practices keep releases fast and consistent.' },
            { tag: 'Dedicated teams', title: 'Embedded with your goals', body: 'Teams that stay with you from discovery to release, with clear ownership and continuity.' },
            { tag: 'Multi-sector', title: 'Built for your industry', body: 'Solutions that fit how pharma, finance, healthcare, manufacturing and infrastructure actually work.' },
            { tag: 'Global reach', title: 'Mumbai HQ, worldwide delivery', body: 'Engineering from India with the communication and time-zone overlap global enterprises expect.' },
          ],
        },
      ],
    },
    {
      id: 'model',
      tone: 'dark',
      eyebrow: 'Our transformation model',
      title: 'From IT assessment to implementation blueprint',
      lead: 'A three-phase program that maps your business requirements against your current IT estate, shapes a future-ready strategy, and leaves you with a plan you can execute.',
      blocks: [
        {
          type: 'cards',
          variant: 'top',
          cols: 3,
          items: [
            { tag: 'Phase I', title: 'Discovery', body: 'Understand what you have and what the business needs.', list: ['Study of existing IT applications', 'Stakeholder interaction', 'Business insights'] },
            { tag: 'Phase II', title: 'Exploration', body: 'Design the future state and the route to it.', list: ['Strategic roadmap', 'Emerging technology (SaaS, PaaS models)', 'IT applications blueprint'] },
            { tag: 'Phase III', title: 'Development', body: 'Deliver the change safely, in stages.', list: ['Risk and migration plan', 'Phase-wise implementation', 'IT portfolio management'] },
          ],
        },
        { type: 'flow', label: 'How every build runs', items: ['Discover', 'Design', 'Develop', 'Scale'] },
      ],
    },
    {
      id: 'capabilities',
      eyebrow: 'What we build',
      title: 'Software, platforms and experiences, from one delivery team',
      blocks: [
        {
          type: 'cards',
          variant: 'icon',
          cols: 2,
          items: [
            {
              icon: 'sparkles',
              title: 'AI & intelligent automation',
              body: 'Intelligence applied to the work your teams already do, with people in the loop.',
              list: [
                'AI solutions: operational copilots, classification and assistants',
                'Machine learning: prediction, anomaly detection and decision support',
                'Robotic process automation for repetitive, rules-based work',
                'Gamification: engagement loops for learning, sales and operations',
              ],
            },
            {
              icon: 'phone',
              title: 'Digital products & experiences',
              body: 'Web, mobile and enterprise software, designed around users and built to last.',
              list: [
                'Custom software: platforms built for reliability and scale',
                'Mobile apps: native-feel iOS and Android, offline-ready',
                'Web portals & e-commerce: fast, SEO-ready sites and storefronts',
                'UI/UX & AR/VR: research-led design and immersive experiences',
              ],
            },
            {
              icon: 'cloud',
              title: 'Cloud, modernisation & infrastructure',
              body: 'Secure, resilient foundations for applications, data and operations.',
              list: [
                'Legacy modernisation: re-platforming to web and cloud',
                'Cloud-native & serverless: microservices, containers and CI/CD',
                'API management: integrating systems, partners and data',
                'IT infrastructure: networks, hosting and managed services',
              ],
            },
            {
              icon: 'chart',
              title: 'Data, IoT & emerging tech',
              body: 'Turning data from systems, sensors and the field into decisions.',
              list: [
                'Big data & analytics: dashboards, BI and advanced analytics',
                'Internet of Things: connected assets, sensors and monitoring',
                'Blockchain: tamper-proof records and transparent workflows',
                'CRM & digital marketing: customer systems from lead to renewal',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'modernisation',
      tone: 'soft',
      eyebrow: 'Application modernisation',
      title: 'Make legacy systems an asset again',
      lead: 'Old systems hold critical data and processes, but they are costly to run and hard to change. We modernise them step by step, without disrupting the business.',
      blocks: [
        {
          type: 'split',
          items: [
            {
              title: 'Legacy modernisation',
              body: 'We transform legacy systems into web-based, integrated applications that are simpler and cheaper to run.',
              list: [
                'Lower IT complexity and running costs',
                'Consistent data across systems',
                'Collaboration across platforms',
                'Integration of related systems into one flow',
                'Compatibility with your existing data formats',
              ],
            },
            {
              title: 'Continuous modernisation',
              body: 'Rather than costly one-time rewrites, we keep applications current with planned, incremental change.',
              list: [
                'Phased rewrites with a clear business case',
                'Migration of on-premise systems to the cloud',
                'Longer application life at lower total cost',
                'Ongoing application management and support',
              ],
            },
          ],
        },
      ],
    },
    {
      blocks: [
        {
          type: 'feature',
          intro: {
            eyebrow: 'Digital product management',
            title: 'From idea to launch, and beyond',
            lead: 'Our digital product managers take new products from concept to launch, then use market data and user feedback to keep improving them.',
          },
          aside: {
            type: 'steps',
            layout: 'list',
            items: [
              { title: 'Product roadmaps tied to business goals' },
              { title: 'User research, co-creation and rapid prototyping' },
              { title: 'Agile and Lean practices to build software and digital products' },
              { title: 'Market testing, including social media' },
              { title: 'Best practice from platform-based business strategies' },
            ],
          },
        },
      ],
    },
    {
      id: 'security',
      tone: 'soft',
      blocks: [
        {
          type: 'columns',
          items: [
            {
              eyebrow: 'IT operating model',
              title: 'Run IT like a service',
              body: 'We combine Lean and ITIL practices so IT services are reliable, measurable and continually improving.',
              blocks: [
                {
                  type: 'steps',
                  layout: 'list',
                  items: [
                    { title: 'ITIL process maturity assessment', body: 'Find out where your service processes stand today' },
                    { title: 'ITIL-based implementation', body: 'Incident, change, problem and service-level management' },
                    { title: 'Integrated Lean + ITIL', body: 'Removing waste from IT service delivery' },
                    { title: 'ISO/IEC 20000 alignment', body: 'Service management practices ready for certification' },
                  ],
                },
              ],
            },
            {
              eyebrow: 'Infosec-first engineering',
              title: 'End-to-end information security',
              body: 'Security is built into every engagement, using a framework aligned to ISO/IEC 27001 that covers:',
              blocks: [
                {
                  type: 'chips',
                  items: [
                    'Security policy',
                    'Security organisation',
                    'Asset management',
                    'HR security',
                    'Physical & environmental',
                    'Operations & communications',
                    'Access control',
                    'Secure acquisition & development',
                    'Incident management',
                    'Business continuity',
                    'Regulatory compliance',
                  ],
                },
                {
                  type: 'info',
                  title: 'Machine learning for IT security',
                  items: [
                    'ML-driven monitoring detects vulnerabilities and attacks automatically, with behaviour analysis across your infrastructure. This saves your security team time for higher-value work. We also offer IT security awareness training.',
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      tone: 'dark',
      eyebrow: 'Proof in our own products',
      title: "Platforms we've built and run",
      lead: "The same team that builds for clients built StratXG's own platforms, now used in the field, on the plant floor and in the boardroom.",
      blocks: [
        {
          type: 'cards',
          variant: 'left',
          cols: 5,
          items: [
            { title: 'BSafe.ai', body: 'AI-driven EHS and field safety' },
            { title: 'LearnXG', body: 'Learning platform and digital academies' },
            { title: 'Digital PMO', body: 'Program governance and live status' },
            { title: 'AuditNexus', body: 'Audit planning, execution and compliance' },
            { title: 'ESG Intelligence', body: 'Emissions, ESG and CBAM reporting' },
          ],
        },
        {
          type: 'chips',
          items: ['Field capture without paper', 'Learning on any device', 'Live dashboards on mobile', 'Alerts that reach the right person', 'Offline sync for remote sites'],
        },
      ],
    },
    {
      eyebrow: 'Industries',
      title: 'The sectors we build for',
      lead: 'Each one is a sector where we already deliver, built around the rules and systems that industry actually uses.',
      blocks: [
        {
          type: 'chips',
          items: [
            { label: 'Banking & Finance', to: '/industries/bfsi' },
            { label: 'Healthcare', to: '/industries/healthcare' },
            { label: 'Pharmaceutical', to: '/contact' },
            { label: 'Infrastructure', to: '/industries/infra' },
            { label: 'Manufacturing', to: '/industries/manufacturing' },
            { label: 'Green Energy', to: '/industries/renewables' },
            { label: 'Education', to: '/industries/education' },
            { label: 'E-commerce', to: '/contact' },
            { label: 'IT & Consulting', to: '/contact' },
            { label: 'Media & Entertainment', to: '/contact' },
          ],
        },
        {
          type: 'chips',
          variant: 'tile',
          heading: 'Technologies we work with',
          items: [
            'Artificial Intelligence',
            'Machine Learning',
            'Robotic Process Automation',
            'Internet of Things',
            'Big Data',
            'Advanced Analytics',
            'Blockchain',
            'AR / VR (Digital Reality)',
            'Cloud-Native',
            'Serverless',
            'Microservices',
            'API Management',
            'CI/CD & DevOps',
          ],
        },
      ],
    },
  ],
  cta: {
    title: 'Ready to start your transformation?',
    body: "Tell us about your systems, your product idea or your program. We'll come back with a clear next step, starting with an assessment of your current IT applications.",
    primary: { label: 'Book a technology assessment', to: '/contact' },
    secondary: { label: 'Explore StratXG Digital', to: 'https://www.stratxgdigital.com' },
  },
}
