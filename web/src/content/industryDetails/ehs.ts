import type { IndustryDetail } from './types'

export const ehs: IndustryDetail = {
  slug: 'ehs',
  crumb: 'EHS & Industrial Safety',
  seo: {
    title: 'EHS Consulting, BSafe.ai & Confined Space Safety | StratXG',
    description:
      'StratXG helps organisations move from reactive, paper-based safety to proactive, data-driven EHS with expert consulting, the BSafe.ai digital EHS platform and hands-on training for high-risk work.',
  },
  hero: {
    eyebrow: 'Environment, Health & Safety',
    title: 'Every worker home safe, every day',
    lead: 'We help organisations move from reactive, paper-based safety to proactive, data-driven EHS. Our work combines expert consulting, the BSafe.ai digital EHS platform and hands-on training, from everyday operations to the highest-risk work.',
    background: '/images/bg/02.jpg',
    primary: { label: 'Book an EHS maturity assessment', to: '/contact' },
    secondary: { label: 'Explore BSafe.ai', to: '#bsafe' },
    extra: {
      type: 'pillars',
      items: [
        { tag: 'Systems', title: 'ISO 45001 & 14001, risk assessment' },
        { tag: 'Digital', title: 'BSafe.ai: permits, incidents, SOS' },
        { tag: 'People', title: 'Training, competence & culture' },
      ],
    },
  },
  sections: [
    {
      eyebrow: 'The challenge',
      title: 'Why serious incidents still happen',
      lead: 'Most organisations have safety rules. The gap is between the rule on paper and what actually happens on site, especially with contractors and non-routine, high-risk work.',
      blocks: [
        {
          type: 'cards',
          variant: 'bar',
          cols: 3,
          items: [
            { title: 'Paper permits', body: 'Permits are signed without checks being done, and are hard to verify or audit.' },
            { title: 'Under-reported near-misses', body: 'Warning signs go unrecorded, so lessons are learned only after an injury.' },
            { title: 'Large contractor workforces', body: 'Varying training and competence across contractors and shifts.' },
            { title: 'High-risk, non-routine work', body: 'Confined spaces, hot work and energy isolation account for many fatal incidents.' },
            { title: 'Growing compliance demands', body: 'Statutory, industry and customer requirements keep increasing.' },
            { title: 'Slow emergency response', body: 'Alerts are delayed, roles are unclear, and no one has a live picture of who is where.' },
          ],
        },
      ],
    },
    {
      tone: 'soft',
      eyebrow: 'Our approach',
      title: 'Systems, digital and people, working together',
      lead: 'Lasting safety performance needs sound management systems, reliable digital controls and a capable, engaged workforce.',
      blocks: [
        {
          type: 'cards',
          variant: 'top',
          cols: 3,
          items: [
            {
              tag: '01 · Systems',
              title: 'EHS consulting',
              body: 'We design and implement the management systems that make safety repeatable.',
              list: ['EHS maturity assessments', 'ISO 45001 and ISO 14001 implementation', 'Hazard identification and risk assessment (HIRA)', 'Safety audits and compliance reviews'],
            },
            {
              tag: '02 · Digital',
              title: 'BSafe.ai platform',
              body: 'We digitise the controls that prevent incidents, in the field and on mobile.',
              list: ['Digital permit-to-work and LOTO', 'Incident and near-miss reporting', 'Inspections, audits and observations', 'Emergency SOS and response'],
            },
            {
              tag: '03 · People',
              title: 'Training & culture',
              body: 'We build competence and ownership at every level.',
              list: ['High-risk work training and certification', 'Permit issuer and receiver training', 'E-learning on LearnXG', 'Leadership safety walks and engagement'],
            },
          ],
        },
      ],
    },
    {
      id: 'bsafe',
      tone: 'dark',
      blocks: [
        {
          type: 'feature',
          intro: {
            eyebrow: 'Digital EHS platform',
            title: "BSafe.ai: safety controls in every worker's hand",
            lead: "BSafe.ai is StratXG's AI-driven EHS platform, built for construction, oil and gas, infrastructure, energy and manufacturing.",
            paragraphs: [
              'It replaces paper permits and registers with mobile workflows that enforce checks before work starts. It also captures incidents and observations from the field, even offline, and alerts the right people instantly in an emergency.',
            ],
          },
          aside: {
            type: 'permit',
            app: 'BSafe.ai',
            ref: 'Permit #CS-0412',
            title: 'Confined space entry',
            sub: 'Sewer chamber · Zone B',
            readings: [
              { label: 'Oxygen', value: 'Within limit' },
              { label: 'Flammable', value: 'Within limit' },
              { label: 'H₂S', value: 'Within limit' },
              { label: 'CO', value: 'Within limit' },
            ],
            checks: [
              'Energy sources isolated & locked',
              'Ventilation running',
              'Entrants trained & medically fit',
              'Escape breathing apparatus issued',
              'Attendant posted outside',
            ],
            badge: 'SOS · Emergency',
          },
        },
        {
          type: 'cards',
          variant: 'top',
          cols: 4,
          items: [
            { title: 'Permit-to-work & LOTO', body: 'Digital permits for hot work, confined space, height and electrical work, with lockout/tagout.' },
            { title: 'Incidents & near-misses', body: 'Quick reporting with photos, investigation, root cause and corrective actions.' },
            { title: 'Inspections & audits', body: 'Checklists, scheduled inspections and tracking of findings to closure.' },
            { title: 'Observations & safety walks', body: 'Unsafe acts and conditions captured by anyone, anywhere.' },
            { title: 'Emergency response', body: 'One-tap SOS, mass alerts, escalation and headcount.' },
            { title: 'Contractor & competence', body: 'Training, medical fitness and authorisation records, checked before work starts.' },
            { title: 'Leading-indicator analytics', body: 'Dashboards that reveal risk trends before an injury.' },
            { title: 'Offline field capture', body: 'Work in remote sites and sync when the network returns.' },
          ],
        },
      ],
    },
    {
      eyebrow: 'High-risk work',
      title: 'Controls for the work that can kill',
      lead: 'We help you define, permit, train for and monitor every category of high-risk activity on your sites.',
      blocks: [
        {
          type: 'cards',
          variant: 'icon',
          cols: 3,
          items: [
            {
              icon: 'target',
              title: 'Confined space entry',
              body: 'Tanks, vessels, sewers, manholes, pits and pipelines.',
              featured: true,
              link: { label: 'Read our guidance', to: '#confined' },
            },
            { icon: 'height', title: 'Work at height', body: 'Fall prevention, scaffolds, harnesses and rescue planning.' },
            { icon: 'flame', title: 'Hot work', body: 'Welding, cutting and grinding, with fire watch and gas checks.' },
            { icon: 'lock', title: 'Energy isolation (LOTO)', body: 'Electrical, mechanical and process isolation, locked and verified.' },
            { icon: 'shovel', title: 'Excavation & trenching', body: 'Shoring, underground services and protection against collapse.' },
            { icon: 'crane', title: 'Lifting operations', body: 'Crane and rigging plans, competent operators and exclusion zones.' },
          ],
        },
      ],
    },
    {
      id: 'confined',
      tone: 'dark',
      eyebrow: 'Focus area · Confined space safety',
      title: 'Confined spaces: understand the risk, control every step',
      blocks: [
        {
          type: 'columns',
          items: [
            {
              title: 'What is a confined space?',
              body: 'A space that is completely or partially enclosed, and which:',
              blocks: [
                {
                  type: 'checks',
                  items: [
                    'is not designed or intended to be occupied by people, but may be entered when work needs to be done; and',
                    'has limited means of entry and exit.',
                  ],
                },
                {
                  type: 'chips',
                  label: 'Examples',
                  items: ['Ditches', 'Tanks', 'Bins', 'Chemical reactors', 'Sewer manholes', 'Long, narrow pipelines', 'Channels', 'Underground maintenance spaces'],
                },
              ],
            },
            {
              title: 'Main risks',
              blocks: [
                {
                  type: 'tiles',
                  cols: 2,
                  items: [
                    { title: 'Asphyxiation', body: 'Oxygen deficiency, or oxygen displaced by other gases (CO₂, CO, CH₄, NOx) during blow-down, seepage or inerting.' },
                    { title: 'Fire or explosion', body: 'From flammable vapours. High temperatures can also raise body temperature dangerously.' },
                    { title: 'Toxic gases and fumes', body: 'Build up in sewers and pits, enter from connected pipes, or leak in from contaminated land.' },
                    { title: 'Hazardous residues', body: 'Residue left in tanks and vessels can give off gases, fumes or vapours.' },
                    { title: 'Drowning', body: 'From a sudden rise in the level of liquid.' },
                    { title: 'Work-generated hazards', body: 'Welding, and volatile or flammable solvents and adhesives.' },
                  ],
                },
              ],
            },
          ],
        },
        {
          type: 'steps',
          layout: 'list',
          heading: 'A safe system of work, step by step',
          intro: 'Every entry should follow a documented safe system of work, put into practice and checked on site.',
          items: [
            { title: 'Risk assessment by an experienced person', body: 'Assess the conditions and the work to be done, identify the precautions needed, and make sure they are developed into a safe system of work and put into practice.' },
            { title: 'Authorisation and medical fitness', body: 'Every entrant must be authorised by their superior, with a medical fitness check before first working in confined spaces and every year after.' },
            { title: 'Suitable, trained people', body: 'Entrants must have confined space training, enough experience of the work, and a suitable build if the layout is restrictive. Training covers procedures, hazards, harness and lifeline, multi-gas detector, escape breathing apparatus and rescue.' },
            { title: 'Clean from outside', body: 'Clean, blow down and discharge residues from outside wherever possible. Never put your head into an opening to look inside.' },
            { title: 'Isolate every energy source', body: 'Disconnect and lock off electrical, mechanical and chemical energy. Blank off or isolate pipelines, and prevent any ingress of gas, vapour, dust, fume or free-flowing solids and liquids.' },
            { title: 'Ventilate, before and throughout', body: 'Open more access points and use mechanical ventilation for an adequate air supply. Ventilate before entry and keep it running for the whole job. Never use oxygen to freshen the air: it greatly increases fire and explosion risk.' },
            { title: 'Test the air, then keep testing', body: 'An experienced person checks from outside, with a correctly calibrated multi-gas detector, that the air is free of toxic and flammable gases and not short of oxygen. The lead entrant carries a detector for continuous monitoring.' },
            { title: 'Check access and egress', body: 'Make sure the entrance is big enough for workers to get in and out easily and to escape safely in an emergency. Use a tripod where required.' },
            { title: 'Attendant and communication', body: "Station an experienced attendant outside at all times. Where visual contact isn't possible, provide two-way communication between inside and outside." },
            { title: 'Secure the space and plan for emergencies', body: 'Secure the space with warning signs to stop unauthorised entry. Prepare emergency and rescue procedures suited to the space, the risks and the rescue needed.' },
          ],
        },
        {
          type: 'cards',
          variant: 'bar',
          cols: 4,
          items: [
            { tag: 'Non-negotiable', title: 'No entry if conditions remain abnormal after draining, cleaning, blow-down and ventilation.' },
            { tag: 'Non-negotiable', title: 'Hot work inside only under the supervision of a competent person.' },
            { tag: 'Non-negotiable', title: 'No portable lights or electrical appliances above 24 volts inside.' },
            { tag: 'Non-negotiable', title: 'Escape breathing apparatus is for evacuation only, never for normal work.' },
          ],
        },
        {
          type: 'feature',
          intro: {
            title: 'Personal & collective protective equipment',
            paragraphs: [
              'Every entrant must be equipped with the right working and protective equipment. Each entrant carries an emergency escape breathing apparatus, which gives a limited supply of breathable air (typically about 15 to 20 minutes) to leave the space if gas is detected or oxygen runs low.',
            ],
          },
          aside: {
            type: 'checks',
            cols: 2,
            items: [
              'Multi-gas detector: pre-entry and continuous',
              'Blowers for forced ventilation',
              'Full-body harness and fall-arrest for each entrant',
              'Lifeline and tripod, where required',
              'Emergency escape breathing apparatus for each entrant',
              'Helmet, safety shoes or gumboots, gloves, glasses',
              'Low-voltage lighting (24 V or below)',
              'Two-way communication equipment',
            ],
          },
        },
        {
          type: 'note',
          text: 'This summary is general guidance to support awareness. Always follow the regulations, standards and site procedures that apply to your operations, and get specific advice for your sites.',
        },
      ],
    },
    {
      eyebrow: 'EHS consulting services',
      title: 'Expert support across the EHS lifecycle',
      blocks: [
        {
          type: 'cards',
          variant: 'left',
          cols: 3,
          items: [
            { title: 'EHS maturity assessment', body: 'An objective benchmark of your systems, controls and culture, with a prioritised roadmap.' },
            { title: 'ISO 45001 & 14001', body: 'Gap analysis, implementation and certification readiness for safety and environmental management systems.' },
            { title: 'Risk assessment & HIRA', body: 'Hazard identification, risk assessment and job safety analysis for routine and non-routine work.' },
            { title: 'Oil & gas safety compliance', body: 'OISD-aligned safety practices, process safety and leadership safety intelligence.' },
            { title: 'Safety audits & inspections', body: 'Independent audits, site inspections and tracking of corrective actions with Audit.ai.' },
            { title: 'Environment & ESG', body: 'Environmental compliance, waste management and ESG reporting.' },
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
              eyebrow: 'Training',
              title: 'Competence that saves lives',
              body: 'Classroom, on-site and e-learning programs on LearnXG, with assessments and certificates.',
              blocks: [
                {
                  type: 'chips',
                  variant: 'tile',
                  items: [
                    'Confined space entry & rescue',
                    'Permit-to-work issuer & receiver',
                    'Lockout / tagout (LOTO)',
                    'Work at height',
                    'Hot work & fire safety',
                    'Gas detection & testing',
                    'First aid & emergency response',
                    'EHS awareness for contractors',
                  ],
                },
              ],
            },
            {
              eyebrow: 'Sectors',
              title: 'Where we make sites safer',
              body: 'Wherever people do high-risk work, often through contractors.',
              blocks: [
                {
                  type: 'cards',
                  variant: 'left',
                  cols: 2,
                  items: [
                    { title: 'Oil & gas', body: 'Refineries, terminals, pipelines' },
                    { title: 'Construction & infrastructure', body: 'EPC sites, roads, tunnels' },
                    { title: 'Water & sewerage', body: 'Manholes, treatment plants' },
                    { title: 'Energy & renewables', body: 'Power plants, solar, BESS' },
                    { title: 'Manufacturing', body: 'Plants, warehouses, utilities' },
                    { title: 'Chemicals & pharma', body: 'Reactors, vessels, process areas' },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  cta: {
    title: 'Make your next shift your safest',
    body: "Start with an EHS maturity assessment or a BSafe.ai demo. We'll show you where your biggest risks are and how to control them.",
    primary: { label: 'Book an EHS maturity assessment', to: '/contact' },
    secondary: { label: 'Request a BSafe.ai demo', to: '/contact' },
  },
}
