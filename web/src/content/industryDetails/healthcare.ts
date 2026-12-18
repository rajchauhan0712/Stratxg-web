import type { IndustryDetail } from './types'

export const healthcare: IndustryDetail = {
  slug: 'healthcare',
  cardId: 'healthcare',
  crumb: 'Healthcare',
  seo: {
    title: 'Healthcare Consulting, NABH Support & Hospital Management System | StratXG',
    description:
      'StratXG helps hospitals, clinic chains and laboratories improve patient experience, protect revenue and meet NABH/NABL quality standards, through healthcare consulting and an integrated Hospital Management System.',
  },
  hero: {
    eyebrow: 'Healthcare',
    title: 'Better patient care. Efficient, accreditation-ready hospitals.',
    lead: 'We help hospitals, clinic chains and laboratories improve patient experience, protect revenue and meet quality standards, through healthcare consulting and an integrated digital hospital platform.',
    background: '/images/bg/13.jpg',
    primary: { label: 'Book an accreditation readiness review', to: '/contact' },
    secondary: { label: 'See the Hospital Management System', to: '#hms' },
    extra: {
      type: 'pills',
      items: [
        'Empanelled by National Productivity Council (NPC), Govt. of India',
        'NABH / NABL accreditation support',
        'ISO 9001:2015 certified',
      ],
    },
  },
  sections: [
    {
      eyebrow: 'The challenge',
      title: 'What healthcare leaders are up against',
      lead: 'Hospitals must deliver better care, prove quality to regulators and insurers, and stay financially healthy, often with paper-based processes and disconnected systems.',
      blocks: [
        {
          type: 'cards',
          variant: 'bar',
          cols: 3,
          items: [
            { title: 'Long waits and poor patient flow', body: 'Appointments, admissions and discharges are slow and hard to coordinate.' },
            { title: 'Revenue leakage', body: 'Missed charges, slow claim settlement and stock pilferage erode margins.' },
            { title: 'Accreditation pressure', body: 'NABH/NABL standards and surprise audits need constant, documented compliance.' },
            { title: 'Scattered clinical records', body: 'Patient histories, orders and vitals sit in files and separate systems.' },
            { title: 'Inventory waste', body: 'Expired drugs and consumables, stock-outs and weak vendor controls.' },
            { title: 'Limited decision data', body: 'Leadership lacks timely reports on occupancy, finance and quality.' },
          ],
        },
      ],
    },
    {
      tone: 'soft',
      eyebrow: 'How we help',
      title: 'Consulting and technology, working together',
      lead: 'Quality and efficiency improve together when processes are fixed first and then digitised. We do both.',
      blocks: [
        {
          type: 'split',
          variant: 'pillar',
          items: [
            {
              title: 'Healthcare consulting & quality',
              body: 'We prepare your hospital or lab for accreditation and redesign how it runs.',
              list: [
                'NABH / NABL accreditation readiness and support',
                'National quality standards (NQAS) and QCI certification support',
                'Patient flow and process improvement using Lean Six Sigma',
                'Revenue cycle and cost optimisation',
                'Staff capacity building and training',
              ],
              link: { label: 'Accreditation support', to: '#nabh' },
            },
            {
              title: 'Digital hospital platform',
              body: 'An integrated Hospital Management System that connects every department, patient and payer.',
              list: [
                'Patient management and self-service portal',
                'Clinical management and electronic medical records',
                'Revenue, billing and insurance claims',
                'Pharmacy and inventory management',
                'Management dashboards and reporting',
              ],
              link: { label: 'Explore the platform', to: '#hms' },
            },
          ],
        },
      ],
    },
    {
      id: 'hms',
      blocks: [
        {
          type: 'feature',
          intro: {
            eyebrow: 'Hospital Management System',
            title: 'One platform for the whole hospital',
            lead: 'Our HMS helps hospitals manage every department, patient and staff member with ease, improve patient experience, cut revenue leakage and run paperless operations, with better reporting for decisions.',
          },
          aside: {
            type: 'columns',
            items: [
              {
                body: 'It can be configured for the administrative, operational and clinical needs of medium to very large hospitals and networks.',
                blocks: [
                  { type: 'chips', items: ['Web-native', 'Integrated', 'Multi-facility', 'Multilingual', 'Scalable'] },
                ],
              },
            ],
          },
        },
        {
          type: 'tabs',
          items: [
            {
              label: 'Patient Management',
              tag: 'Patient experience',
              title: 'Patient Management Portal',
              body: 'Single-screen workflows that move patients through the hospital faster, from appointment to discharge, with self-service at every step.',
              checks: [
                'Single-screen flows that simplify front-office operations',
                'Shorter patient waiting times and fewer delays',
                'Bed occupancy and maintenance management',
                'Instant record transfers between departments',
                'Automated appointment reminders by call, SMS and email',
                'Patient self-service portal',
                'Admission, transfer and discharge management',
                'Emergency response coordination',
              ],
            },
            {
              label: 'Clinical Management',
              tag: 'Clinical care',
              title: 'Clinical Management',
              body: 'A complete, longitudinal view of every patient, with decision support that helps clinicians act quickly and accurately.',
              checks: [
                'Longitudinal patient summary views',
                'Computerised Physician Order Entry (CPOE)',
                'Detailed screens and graphs of patient vitals',
                'Configurable clinical documentation templates',
                'Clinical decision support with coded diagnoses and procedures',
                'Electronic medical records: record, update and archive',
                'Integration with the MIMS drug database',
              ],
            },
            {
              label: 'Revenue Management',
              tag: 'Financial health',
              title: 'Revenue Management',
              body: 'Capture every charge, settle claims faster and give finance teams the intelligence to plan with confidence.',
              checks: [
                'Integration with insurers, TPAs and government payer systems',
                'Create, update and assign treatment packages',
                'Claims management for faster bill settlement',
                'Support for multiple payment sources',
                'Automated credit and collections monitoring',
                'Finance business intelligence for planning',
              ],
            },
            {
              label: 'Inventory Management',
              tag: 'Supply chain',
              title: 'Inventory Management',
              body: 'Real-time control of drugs and consumables across every store and location, which reduces waste and pilferage.',
              checks: [
                'Real-time, usage-based perpetual inventory',
                'Automatic alerts at reorder level',
                'Purchase requests raised directly by stores',
                'Vendor management for rates and contracts',
                'Expiry management to reduce wastage',
                'Regular physical stock-takes',
                'Consignment inventory and multi-location access',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'nabh',
      tone: 'soft',
      blocks: [
        {
          type: 'columns',
          items: [
            {
              eyebrow: 'Accreditation',
              title: 'NABH / NABL certification support',
              body: 'Accreditation shows patients, insurers and regulators that your quality is real. Our experts guide you from first assessment to certification, and keep you ready for renewal. We support hospitals of every size, including Small Healthcare Organisations (SHCOs) of up to 50 beds, as well as diagnostic and pathology laboratories.',
              blocks: [
                { type: 'video', src: 'https://www.youtube.com/embed/21gMvZRpLZg', title: 'StratXG Healthcare NABH/NABL Certification' },
              ],
            },
            {
              blocks: [
                {
                  type: 'steps',
                  layout: 'list',
                  items: [
                    { title: 'Initial assessment', body: 'A gap analysis of your current practices against NABH / NABL standards.' },
                    { title: 'Implementation of standards', body: 'Policies, SOPs, documentation and staff training to put the guidelines in place.' },
                    { title: 'Quarterly audits', body: 'Regular internal audits to track compliance and prepare for surprise assessments.' },
                    { title: 'Closure of non-compliances', body: 'Corrective and preventive actions until every gap is closed.' },
                    { title: 'Renewal readiness', body: 'Ongoing support to sustain standards and renew your certificate on time.' },
                  ],
                },
                {
                  type: 'info',
                  title: 'Good to know',
                  items: [
                    'Hospitals usually implement the standards and complete a self-assessment for a period before applying.',
                    'NABH can carry out surprise audits to check that standards are sustained.',
                    'Entry-level certificates must be renewed periodically.',
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      eyebrow: 'Capacity building',
      title: 'Healthcare training & certification',
      lead: 'Lasting quality depends on people. We train clinical and support staff through workshops and on our LearnXG platform.',
      blocks: [
        {
          type: 'cards',
          variant: 'bar',
          cols: 4,
          items: [
            { title: 'Biomedical waste management', body: 'Awareness and certification on safe segregation, handling and disposal.' },
            { title: 'Infection prevention & control', body: 'Practical training to reduce hospital-acquired (nosocomial) infections.' },
            { title: 'Quality & patient safety', body: 'NABH awareness, documentation discipline and patient safety practices.' },
            { title: 'Lean Six Sigma for healthcare', body: 'Process improvement methods to cut waiting times and errors.' },
          ],
        },
      ],
    },
    {
      tone: 'dark',
      eyebrow: 'Who we work with',
      title: 'Built for every kind of care provider',
      blocks: [
        {
          type: 'cards',
          variant: 'top',
          cols: 4,
          items: [
            { title: 'Multi-specialty hospitals & networks', body: 'Integrated operations and governance across facilities.' },
            { title: 'Small hospitals & nursing homes', body: 'Affordable digitisation and a clear route to NABH.' },
            { title: 'Specialty & fertility clinic chains', body: 'Patient apps, portals and consistent service across centres.' },
            { title: 'Diagnostic & pathology labs', body: 'NABL readiness, quality systems and digital workflows.' },
          ],
        },
      ],
    },
  ],
  cta: {
    title: 'Ready to transform your hospital?',
    body: "Start with an accreditation readiness review or a walkthrough of our Hospital Management System. We'll show you where to improve care, compliance and revenue.",
    primary: { label: 'Book a readiness review', to: '/contact' },
    secondary: { label: 'Request an HMS demo', to: '/contact' },
  },
}
