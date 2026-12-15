export const advisors = {
  pageTitle: {
    eyebrow: 'Advisory council',
    title: 'Our advisors',
    subtitle:
      'Senior practitioners who bring hands-on industry and technology experience to every StratXG engagement, from strategy to execution.',
    background: '/images/bg/13.jpg',
  },

  stats: [
    { value: '15', label: 'Advisors & mentors' },
    { value: '4', label: 'Practice areas' },
    { value: 'India + Global', label: 'Market reach' },
  ],

  intro: {
    eyebrow: 'Why it matters',
    title: 'Experience that sharpens every recommendation',
    lead: 'Transformation succeeds when strategy is grounded in how an industry actually works. Our advisory council gives StratXG clients direct access to that judgement.',
    body: 'Our advisors are leaders and specialists in business strategy, banking, emerging technology, cyber security, utilities, healthcare, renewable energy, HR and education. They challenge our thinking, open doors to new markets and partners, and make sure every roadmap we design is practical, credible and built to deliver results.',
    steps: [
      {
        title: 'Shape the strategy',
        body: 'They pressure-test the direction and the business case before a single system is built.',
      },
      {
        title: 'Bring domain depth',
        body: 'Sector specialists make sure solutions fit the realities of each industry and its regulations.',
      },
      {
        title: 'Guide the technology',
        body: 'Technology advisors steer architecture, security and platform choices.',
      },
      {
        title: 'Open new doors',
        body: 'They connect clients with alliances, ventures and international markets.',
      },
    ],
  },

  council: {
    eyebrow: 'Meet the council',
    title: 'Advisors by practice area',
  },

  filters: [
    { id: 'all', label: 'All advisors' },
    { id: 'strategy', label: 'Strategy & Growth' },
    { id: 'digital', label: 'Digital & Technology' },
    { id: 'industry', label: 'Industry Expertise' },
    { id: 'people', label: 'People & Learning' },
  ] as const,

  groups: [
    {
      id: 'strategy',
      title: 'Strategy & Growth',
      description:
        'Business strategy, alliances, ventures, brand and international expansion.',
      accent: 'brand' as const,
      people: [
        {
          name: 'Prashanth Pereira',
          title: 'Advisor, Business Strategy & Banking',
          image: '/images/team/prashant.jpg',
        },
        {
          name: 'Nitin Khedkar',
          title: 'Advisor, Strategic Alliances & Ventures',
          image: '/images/team/15.jpg',
        },
        {
          name: 'Venkat Narayanan',
          title: 'Advisor, International Markets',
          image: '/images/team/16.jpg',
        },
        {
          name: 'Ajay Sharma',
          title: 'Mentor, International Business',
          image: '/images/team/31.jpg',
        },
        {
          name: 'Sheldon Santwan',
          title: 'Mentor, Marketing & Digital',
          image: '/images/team/21.jpg',
        },
      ],
    },
    {
      id: 'digital',
      title: 'Digital & Technology',
      description:
        'Emerging technology, enterprise systems, product innovation, digital payments and cyber security.',
      accent: 'accent' as const,
      people: [
        {
          name: 'Sridhar G.R.',
          title: 'Advisor, Emerging Technology',
          image: '/images/team/11.jpg',
        },
        {
          name: 'Anil Goel',
          title: 'Mentor, Digital Technology',
          image: '/images/team/32.jpeg',
        },
        {
          name: 'Gaurav Khandelwal',
          title: 'Senior Consultant, ERP Transformation',
          image: '/images/team/17.jpg',
        },
        {
          name: 'Sumit Kumar Gupta',
          title:
            'Advisor, Blockchain, Product Innovation & Design Thinking',
          image: '/images/team/22.jpg',
        },
        {
          name: 'Anil Bhavshetty',
          title:
            'Global Advisor, Digital Payments, Cyber Security, Risk & Compliance',
          image: '/images/team/29.jpg',
        },
      ],
    },
    {
      id: 'industry',
      title: 'Industry Expertise',
      description:
        'Sector depth in the industries where StratXG does most of its transformation work.',
      accent: 'brandSoft' as const,
      people: [
        {
          name: 'Pankaj Sharma',
          title: 'Advisor, Utility Solutions',
          image: '/images/team/16.png',
        },
        {
          name: 'Prasad Nair',
          title: 'Advisor, Healthcare Services',
          image: '/images/team/12.jpg',
        },
        {
          name: 'Ganesh Padmanabhan',
          title: 'Advisor, Renewable Energy',
          image: '/images/team/14.jpg',
        },
      ],
    },
    {
      id: 'people',
      title: 'People & Learning',
      description:
        'HR transformation and learning practices, so the change takes hold in the people who run the business.',
      accent: 'accentDark' as const,
      people: [
        {
          name: 'Nilofur Khandwawala',
          title: 'Advisor, HR Transformation',
          image: '/images/team/09.jpg',
        },
        {
          name: 'Dr. Reeta Sonawat',
          title: 'Mentor, Education & Learning Practices',
          image: '/images/team/27.jpg',
        },
      ],
    },
  ],

  cta: {
    title: 'Put our collective experience to work',
    body: "Talk to us about your transformation agenda. We'll bring the right mix of consultants, technologists and advisors to the table.",
    primary: { label: 'Talk to us', to: '/contact' },
    secondary: { label: 'Join our advisory network', to: '/contact' },
  },
} as const

export type AdvisorFilterId = (typeof advisors.filters)[number]['id']
export type AdvisorGroupId = (typeof advisors.groups)[number]['id']
