import type { IndustryDetail } from './types'

export const smartcity: IndustryDetail = {
  slug: 'smartcity',
  cardId: 'smartcity',
  crumb: 'Smart Cities & Urban Services',
  seo: {
    title: 'Smart City Consulting & Solutions: AI, IoT & Command Centres | StratXG',
    description:
      'StratXG helps cities, utilities and campuses plan and deploy AI, IoT and RPA-based smart city solutions for public safety, traffic, parking, energy and emergency response, brought together in an integrated command centre.',
  },
  hero: {
    eyebrow: 'Smart Cities & Urban Services',
    title: 'Cities that see, respond and improve, every day',
    lead: 'We help cities, utilities and large campuses plan and deploy connected solutions for safer streets, smoother traffic, efficient energy and faster emergency response, all brought together in one command centre.',
    background: '/images/bg/02.jpg',
    primary: { label: 'Plan your smart city roadmap', to: '/contact' },
    secondary: { label: 'Explore solutions', to: '#solutions' },
    extra: { type: 'pills', items: ['AI', 'IoT', 'RPA', 'GIS & Drones', 'Command Centre'] },
  },
  sections: [
    {
      eyebrow: 'The challenge',
      title: 'Growing cities, stretched systems',
      lead: 'Urban populations, vehicles and infrastructure grow faster than the staff and budgets to manage them. Departments often work with separate systems and limited real-time data.',
      blocks: [
        {
          type: 'cards',
          variant: 'bar',
          cols: 3,
          items: [
            { title: 'Public safety gaps', body: 'Hundreds of cameras, but too few people to watch them, and slow response to incidents.' },
            { title: 'Congestion and violations', body: "Manual traffic enforcement can't keep pace with rising vehicle numbers." },
            { title: 'Parking pressure', body: 'Street parking crowds out pedestrians and active street fronts.' },
            { title: 'Energy and grid strain', body: 'Grids built for a different era must now handle solar and distributed generation.' },
            { title: 'Departments in silos', body: "Police, traffic, utilities and civic services can't see each other's data." },
            { title: 'Out-of-date base data', body: 'Maps and asset records lag behind what is actually on the ground.' },
          ],
        },
      ],
    },
    {
      tone: 'dark',
      eyebrow: 'How a smart city works',
      title: 'From sensors to action',
      lead: 'A smart city connects information technology and physical devices on an IoT network, so officials can monitor the city in real time, interact with citizens and infrastructure, and improve services over time.',
      blocks: [
        {
          type: 'steps',
          items: [
            { title: 'Sense', body: 'Cameras, sensors, meters, RFID tags and drones capture what is happening.' },
            { title: 'Connect', body: 'Secure networks bring every feed into one data platform.' },
            { title: 'Analyse', body: 'AI and analytics detect events, patterns and risks automatically.' },
            { title: 'Act', body: 'The command centre, field teams and RPA workflows respond fast.' },
          ],
        },
      ],
    },
    {
      id: 'solutions',
      tone: 'soft',
      eyebrow: 'Our solutions',
      title: 'AI, IoT and RPA-based smart city solutions',
      blocks: [
        {
          type: 'cards',
          variant: 'icon',
          cols: 3,
          items: [
            {
              icon: 'shield',
              title: 'Public safety & security',
              body: 'AI-powered video and alerting that helps police and security teams act faster.',
              list: ['Face recognition', 'CCTV-based suspect tracking', 'Perimeter watch system', 'Concealed metal detection', 'Emergency alerts for children and senior citizens'],
            },
            {
              icon: 'car',
              title: 'Smart mobility & traffic',
              body: 'Automated monitoring and enforcement for safer, smoother roads.',
              list: ['AI-based traffic monitoring', 'Real-time traffic violation detection', 'Vehicle authentication', 'RFID-based vehicle tagging and ANPR', 'Smart parking management'],
            },
            {
              icon: 'zap',
              title: 'Energy & utilities',
              body: 'Visibility and control for power, solar and utility networks.',
              list: ['Energy monitoring solutions', 'Rooftop and street solar integration', 'Smart grid for utilities', 'Integrated SCADA'],
              link: { label: 'Utilities solutions', to: '/industries/utilities' },
            },
          ],
        },
        {
          type: 'cards',
          variant: 'icon',
          cols: 2,
          items: [
            {
              icon: 'pin',
              title: 'City operations & field mobility',
              body: 'Mobile tools and automation that let field teams and civic services work smarter.',
              list: [
                'Field force automation and mobile apps',
                'Integrated command centre',
                'Network operation centres for data centres and toll plazas',
                'Plant and facility surveillance',
                'Municipal solid waste and waste-to-energy',
              ],
              link: { label: 'Waste-to-energy solutions', to: '/industries/renewables#wte' },
            },
            {
              icon: 'database',
              title: 'Data, GIS & digital twins',
              body: 'Accurate, current data about the city as the foundation for every decision.',
              list: [
                'GIS mapping on the land base',
                'Real-time data capture using drones',
                '3D modelling and visualisation',
                'Augmented reality that shows field teams temperatures, pressures and work orders on the asset',
                'Data engineering and analytics platforms',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'command',
      tone: 'dark',
      blocks: [
        {
          type: 'feature',
          intro: {
            eyebrow: 'Integrated command centre',
            title: 'One screen for the whole city',
            lead: 'The command centre brings video, traffic, utilities, emergency alerts and field teams together, so one team can see an incident, coordinate the response and track it to closure.',
            paragraphs: ['We design, integrate and operate command centres for cities, toll networks, data centres and industrial plants.'],
            chips: ['City surveillance & safety', 'Traffic & parking', 'Data centre NOC', 'Toll network NOC', 'Plant surveillance', 'Integrated SCADA'],
          },
          aside: {
            type: 'screen',
            items: [
              { tag: 'Public safety', title: 'Suspect match · Zone 4', body: 'Alert sent to patrol unit' },
              { tag: 'Traffic', title: 'Signal violation · Junction 12', body: 'Challan generated' },
              { tag: 'Energy', title: 'Feeder load at 86%', body: 'Load balancing advised' },
              { tag: 'Parking', title: 'Sector 7 · 42 bays free', body: 'Guidance boards updated' },
              { tag: 'Emergency', title: 'Senior citizen SOS', body: 'Responder dispatched' },
              { tag: 'Field force', title: '18 crews active', body: '3 work orders closed' },
            ],
          },
        },
      ],
    },
    {
      eyebrow: 'Planning & advisory',
      title: 'Consulting that shapes the city, not just the technology',
      blocks: [
        {
          type: 'split',
          items: [
            {
              title: 'A new approach to the power grid',
              body: 'Much of today\'s grid was built for very different needs. Generation is becoming decentralised, with solar and other producers feeding in, and storage reaching down to individual households. We help utilities plan smart-grid upgrades that handle this sustainably.',
              list: ['Grid modernisation roadmaps', 'Distributed generation and storage integration', 'Smart metering and energy analytics'],
            },
            {
              title: 'Car parking strategy',
              body: 'Parking shapes how a city feels. We combine planning advice with smart parking technology to free up streets for people.',
              list: [
                'Shared car programs to reduce private parking demand',
                'Underground parking to keep street fronts active',
                'Mechanical stack parking plans',
                'Multi-use parking facilities',
              ],
            },
          ],
        },
      ],
    },
    {
      tone: 'soft',
      eyebrow: 'How we deliver',
      title: 'From strategy to a running city platform',
      blocks: [
        {
          type: 'steps',
          items: [
            { title: 'Assess', body: 'Needs, priorities and current infrastructure' },
            { title: 'Plan', body: 'Roadmap, DPR and business case' },
            { title: 'Integrate', body: 'Devices, networks and software platforms' },
            { title: 'Operate', body: 'Command centre and field operations' },
            { title: 'Improve', body: 'Data-driven upgrades and new services' },
          ],
        },
      ],
    },
    {
      eyebrow: 'Who we work with',
      title: 'Partners in urban transformation',
      blocks: [
        {
          type: 'cards',
          variant: 'left',
          cols: 3,
          items: [
            { title: 'Municipal corporations & city bodies', body: 'Citizen services and city operations' },
            { title: 'Police & traffic departments', body: 'Surveillance, enforcement and emergency response' },
            { title: 'Power & water utilities', body: 'Smart grid, metering and SCADA' },
            { title: 'Highway & toll operators', body: 'Network operations and vehicle authentication' },
            { title: 'Townships & campuses', body: 'Security, parking and energy for gated communities' },
            { title: 'Industrial parks & plants', body: 'Perimeter security and plant surveillance' },
          ],
        },
        {
          type: 'cards',
          variant: 'plain',
          cols: 2,
          heading: 'Strategic alliances',
          items: [
            { title: 'VIKAT Teleservices', body: 'Smart city consulting, technology integration, IT and telecom infrastructure, and managed services for large projects.' },
            { title: 'Planet Geo Technologies', body: 'Geospatial data and mapping for utilities, smart cities and renewable energy.' },
          ],
        },
      ],
    },
  ],
  cta: {
    title: 'Ready to make your city smarter?',
    body: "Whether you're starting with one solution or planning a full command centre, we'll help you set priorities, build the business case and deliver.",
    primary: { label: 'Plan your smart city roadmap', to: '/contact' },
    secondary: { label: 'Request a solution demo', to: '/contact' },
  },
}
