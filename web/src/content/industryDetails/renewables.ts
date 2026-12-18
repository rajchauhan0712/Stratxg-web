import type { IndustryDetail } from './types'

export const renewables: IndustryDetail = {
  slug: 'renewables',
  cardId: 'energy',
  crumb: 'Renewable Energy & Sustainability',
  seo: {
    title: 'Renewable Energy, ESG & Waste-to-Energy Consulting | StratXG',
    description:
      'StratXG helps developers, operators, cities and industry build, run and report on the clean-energy economy: solar and battery storage, EV battery lifecycle, waste-to-energy, and ESG, GHG and CBAM compliance.',
  },
  hero: {
    eyebrow: 'Renewable Energy & Sustainability',
    title: 'Powering the transition, from clean energy to circular resources',
    lead: 'We help developers, operators, cities and industry build, run and report on the clean-energy economy. Our work spans solar and battery storage, EV batteries, waste-to-energy and carbon compliance, combining consulting with digital platforms.',
    background: '/images/bg/13.jpg',
    primary: { label: 'Talk to our energy team', to: '/contact' },
    secondary: { label: 'Explore practice areas', to: '#areas' },
    extra: {
      type: 'jump',
      items: [
        { label: 'Solar & Battery Storage', href: '#solar' },
        { label: 'EV & Battery Lifecycle', href: '#ev' },
        { label: 'Waste-to-Energy & MSW', href: '#wte' },
        { label: 'ESG, GHG & Carbon', href: '#esg' },
      ],
    },
  },
  sections: [
    {
      eyebrow: 'Why now',
      title: 'The forces reshaping energy and resources',
      lead: 'The energy transition brings opportunity and pressure at the same time: new assets to deliver, new risks to manage and new rules to report against.',
      blocks: [
        {
          type: 'cards',
          variant: 'top',
          cols: 4,
          items: [
            { title: 'Net-zero commitments', body: 'Companies and governments are moving to clean power, storage and electric mobility at speed.' },
            { title: 'Carbon rules with real cost', body: "The EU's Carbon Border Adjustment Mechanism (CBAM) and India's carbon market make emissions a business number." },
            { title: 'The urban waste challenge', body: 'Growing cities need to divert waste from landfills and recover value from it.' },
            { title: 'Safety and quality of new assets', body: 'Battery plants, solar farms and waste facilities bring new hazards that need mature systems.' },
          ],
        },
      ],
    },
    {
      id: 'areas',
      tone: 'soft',
      eyebrow: 'Our practice areas',
      title: 'Four ways we accelerate the transition',
      blocks: [
        {
          type: 'rows',
          items: [
            {
              id: 'solar',
              num: '01 · Clean power',
              title: 'Solar & battery energy storage',
              paragraphs: [
                'Developers and EPC contractors are racing to commission solar and battery energy storage systems (BESS). We help them deliver on schedule and run safely from day one.',
                'We combine project governance with the quality and safety management systems that new energy assets need.',
              ],
              chips: ['Digital PMO', 'BSafe.ai', 'Audit.ai', 'Geospatial mapping'],
              aside: {
                type: 'tiles',
                items: [
                  { title: 'Project governance', body: 'Digital PMO, schedule and cost control for solar and BESS projects' },
                  { title: 'Quality & safety systems', body: 'QHSE manuals, SOPs and controls designed for BESS and solar plants' },
                  { title: 'Site safety', body: 'Permit-to-work, incident reporting and emergency response with BSafe.ai' },
                  { title: 'O&M excellence', body: 'Maintenance processes, inspections and performance dashboards' },
                  { title: 'Site & asset mapping', body: 'Geospatial data for site selection and asset tracking' },
                  { title: 'Distributed solar', body: 'Integrated solar street lighting for roads, sites and villages' },
                ],
              },
            },
            {
              id: 'ev',
              num: '02 · E-mobility',
              title: 'EV & battery lifecycle intelligence',
              paragraphs: [
                'The battery is the most valuable and least visible asset in an electric fleet. VoltCore, our battery operations and lifecycle intelligence platform, gives operators full visibility from first charge to second life.',
              ],
              chips: ['VoltCore', 'IoT', 'Analytics'],
              aside: {
                type: 'tiles',
                items: [
                  { title: 'Battery health monitoring', body: 'Track state of health, cycles and degradation across the fleet' },
                  { title: 'Charging & swap operations', body: 'Plan and monitor charging and swapping for higher uptime' },
                  { title: 'Warranty & lifecycle records', body: 'A complete history of every battery for warranty and resale' },
                  { title: 'Second life & recycling', body: 'Data to decide on re-use, refurbishment or recycling' },
                ],
              },
            },
            {
              id: 'wte',
              num: '03 · Circular resources',
              title: 'Municipal solid waste & waste-to-energy',
              paragraphs: [
                'We provide end-to-end consulting and digital solutions for municipal solid waste (MSW), turning a disposal problem into a source of compost, fuel and energy.',
                "Roughly half of urban waste is organic, so composting and energy recovery can divert large volumes from landfill, cutting methane and leachate. Waste-to-energy complements recycling by recovering value from what can't be recycled.",
              ],
              chips: ['DPR & feasibility', 'IoT & tracking', 'Command centre'],
              aside: {
                type: 'tiles',
                items: [
                  { title: 'MSW core process management', body: 'Collection, transport, segregation and processing, designed and digitised' },
                  { title: 'Composting', body: 'Controlled aerobic composting that produces high-quality soil amendment' },
                  { title: 'Refuse-derived fuel (RDF)', body: 'Screening, shredding, separation, drying and densification into fuel' },
                  { title: 'Energy generation', body: 'Electricity, heat or fuel from non-recyclable waste' },
                  { title: 'Leachate management', body: 'Safe collection and treatment to protect ground and surface water' },
                  { title: 'Digital waste operations', body: 'Vehicle tracking, smart bins, weighbridge data and dashboards' },
                ],
              },
            },
          ],
        },
        {
          type: 'steps',
          heading: 'How we recover value from waste',
          items: [
            { title: 'Collect', body: 'Door-to-door and bulk collection, tracked' },
            { title: 'Segregate', body: 'Wet, dry, recyclable and inert streams' },
            { title: 'Process', body: 'Composting, RDF and energy recovery' },
            { title: 'Recover', body: 'Compost, fuel, power and metals' },
            { title: 'Dispose safely', body: 'Engineered landfill and leachate control' },
          ],
        },
        {
          type: 'cards',
          variant: 'left',
          cols: 4,
          heading: 'Energy recovery routes',
          items: [
            { title: 'Combustion', body: 'Heat and power from non-recyclable fractions' },
            { title: 'Gasification', body: 'Conversion of waste into synthesis gas' },
            { title: 'Pyrolysis', body: 'Thermal breakdown into oil, gas and char' },
            { title: 'Anaerobic digestion', body: 'Biogas from organic waste' },
          ],
        },
        {
          type: 'rows',
          items: [
            {
              id: 'esg',
              num: '04 · Carbon & disclosure',
              title: 'ESG, GHG & carbon compliance',
              paragraphs: [
                'Emissions are now a business number that affects exports, financing and reputation. Our ESG & CBAM Intelligence platform and advisory team help you measure accurately, reduce credibly and report with confidence.',
                'This is especially valuable for energy-intensive sectors such as steel, cement, aluminium and chemicals.',
              ],
              chips: ['ESG & CBAM Intelligence', 'ISO 14064', 'AI audit readiness'],
              aside: {
                type: 'tiles',
                items: [
                  { title: 'GHG inventory', body: 'Scope 1, 2 and 3 emissions, aligned to ISO 14064 and the GHG Protocol' },
                  { title: 'CBAM readiness', body: 'Embedded-emissions data and reporting for EU exports' },
                  { title: 'India carbon market', body: "Readiness for compliance under India's carbon credit trading scheme" },
                  { title: 'ESG reporting', body: 'Data collection, disclosures and BRSR-style reporting' },
                  { title: 'Decarbonisation roadmap', body: 'Reduction levers, targets and progress tracking' },
                  { title: 'ESG audit & training', body: 'AI-assisted audit readiness and ESG courses on LearnXG' },
                ],
              },
            },
          ],
        },
      ],
    },
    {
      tone: 'dark',
      eyebrow: 'End-to-end support',
      title: 'From feasibility to verified results',
      lead: 'We can support a single stage or the full lifecycle of your clean-energy or waste project.',
      blocks: [
        {
          type: 'steps',
          items: [
            { title: 'Assess', body: 'Feasibility, DPRs and business cases' },
            { title: 'Plan', body: 'Design, procurement and project set-up' },
            { title: 'Build', body: 'PMO, quality and safety through commissioning' },
            { title: 'Operate', body: 'Digital O&M, IoT monitoring and analytics' },
            { title: 'Report', body: 'ESG, GHG and regulatory disclosures' },
          ],
        },
      ],
    },
    {
      eyebrow: 'Our platforms',
      title: 'Digital tools built for the energy transition',
      blocks: [
        {
          type: 'cards',
          variant: 'left',
          cols: 3,
          items: [
            { title: 'VoltCore', body: 'Battery operations and lifecycle intelligence' },
            { title: 'ESG & CBAM Intelligence', body: 'GHG accounting and carbon reporting' },
            { title: 'BSafe.ai', body: 'AI-driven EHS and site safety', link: { label: 'EHS & safety', to: '/industries/ehs' } },
            { title: 'Digital PMO', body: 'Project and portfolio governance' },
            { title: 'Audit.ai', body: 'Quality, safety and compliance audits' },
            { title: 'LearnXG', body: 'ESG, safety and technical training' },
          ],
        },
        {
          type: 'cards',
          variant: 'plain',
          cols: 5,
          heading: 'Who we work with',
          items: [
            { title: 'Developers & IPPs', body: 'Solar, wind and storage portfolios' },
            { title: 'EPC contractors', body: 'Delivery, quality and safety' },
            { title: 'Cities & urban bodies', body: 'MSW and waste-to-energy programs' },
            { title: 'Industrial emitters', body: 'Steel, cement, chemicals and exporters' },
            { title: 'EV fleets & OEMs', body: 'Battery and charging operations' },
          ],
        },
        {
          type: 'people',
          body: 'Our renewable energy advisor brings sector depth to every engagement.',
          items: [{ initials: 'GP', name: 'Ganesh Padmanabhan', role: 'Advisor, Renewable Energy' }],
          link: { label: 'Meet our advisors', to: '/advisors' },
        },
      ],
    },
  ],
  cta: {
    title: 'Building, running or reporting on clean energy?',
    body: "Whether it's a battery plant to commission, a fleet to optimise, a city's waste to manage or emissions to disclose, we'll help you plan the next step.",
    primary: { label: 'Talk to our energy team', to: '/contact' },
    secondary: { label: 'Request an ESG readiness review', to: '/contact' },
  },
}
