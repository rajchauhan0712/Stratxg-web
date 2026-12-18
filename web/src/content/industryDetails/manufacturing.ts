import type { IndustryDetail } from './types'

export const manufacturing: IndustryDetail = {
  slug: 'manufacturing',
  cardId: 'manufacturing',
  crumb: 'Manufacturing & Textile',
  seo: {
    title: 'Manufacturing & Textile Consulting and Textile ERP | StratXG',
    description:
      'StratXG helps manufacturers cut waste, defects and cost with operational excellence consulting and digital factory tools, including a cloud Textile & Apparel ERP that tracks every lot through every stage.',
  },
  hero: {
    eyebrow: 'Manufacturing & Textile',
    title: 'Full visibility from raw material to dispatch',
    lead: 'We help manufacturers cut waste, defects and cost by combining operational excellence consulting with digital factory tools, including our cloud Textile & Apparel ERP that tracks every lot through every stage.',
    background: '/images/bg/13.jpg',
    primary: { label: 'Request a Textile ERP demo', to: '/contact' },
    secondary: { label: 'Operational excellence services', to: '#excellence' },
    extra: { type: 'pills', items: ['Zero defects', 'Zero waste', 'Zero harm'] },
  },
  sections: [
    {
      eyebrow: 'The challenge',
      title: 'Where margins leak on the shop floor',
      lead: 'In manufacturing, and especially in textiles and apparel, profit is won or lost on material use, flow and quality, often across many units and job-workers.',
      blocks: [
        {
          type: 'cards',
          variant: 'bar',
          cols: 3,
          items: [
            { title: 'Fabric and material wastage', body: 'Width shortages, damage and end-bits go unrecorded, so the cause is never fixed.' },
            { title: 'No visibility of work in progress', body: "Nobody knows exactly which stage a lot has reached, or why it's delayed." },
            { title: 'Unreliable costing', body: 'Actual material and labour costs drift from estimates without anyone noticing.' },
            { title: 'Quality defects and rework', body: "Defects are found late, and improvement efforts don't last." },
            { title: 'Stock-outs and excess stock', body: 'Raw material runs out unexpectedly while other stock sits idle.' },
            { title: 'Paper-based, multi-unit control', body: 'Branches, units and job-work partners report late, on paper.' },
          ],
        },
      ],
    },
    {
      tone: 'soft',
      eyebrow: 'How we help',
      title: 'Better processes, then better systems',
      lead: 'Technology only pays off when the process underneath is sound. We fix both.',
      blocks: [
        {
          type: 'split',
          variant: 'pillar',
          items: [
            {
              title: 'Operational excellence consulting',
              body: 'Proven methods to improve quality, productivity and safety on the shop floor.',
              list: ['Lean Six Sigma and waste elimination', 'Quality circles and zero-defect programs', 'ISO management systems and audits', 'Industrial safety and EHS systems'],
              link: { label: 'Operational excellence', to: '#excellence' },
            },
            {
              title: 'Digital factory',
              body: 'Cloud ERP and platforms that give you real-time control across every unit.',
              list: ['Textile & Apparel ERP', 'Inventory, sales, billing and accounting', 'HR, attendance and payroll', 'Dashboards, mobile apps and CRM'],
              link: { label: 'Textile & Apparel ERP', to: '#erp' },
            },
          ],
        },
      ],
    },
    {
      id: 'erp',
      blocks: [
        {
          type: 'feature',
          intro: {
            eyebrow: 'Flagship solution',
            title: 'StratXG Textile & Apparel ERP',
            lead: 'A cloud-based ERP built for textile and garment manufacturing. It covers every stage from cutting, stitching, embroidery and buttoning to washing and dispatch.',
            paragraphs: [
              'It tracks costing, reduces wastage, and follows every fabric process and job-work order, so factories, offices and job-workers share the same real-time information. The result is shorter lead times, tighter cost control, smoother purchasing and a stronger supply chain.',
            ],
          },
          aside: {
            type: 'cards',
            variant: 'icon',
            cols: 1,
            items: [
              { icon: 'cloud', title: 'Cloud or on-premise', body: 'Flexible deployment to suit your IT policy' },
              { icon: 'phone', title: 'Any browser, any device', body: 'Mobile, tablet or laptop, from anywhere' },
              { icon: 'building', title: 'Multi-branch, multi-unit', body: 'Manage every unit from one place' },
            ],
          },
        },
        {
          type: 'lot',
          title: 'Track every lot, at every stage',
          body: 'See exactly where each lot is, and capture wastage and its cause at every step of the process.',
          stages: ['Fabric inward', 'Cutting', 'Stitching', 'Embroidery', 'Kaja & buttoning', 'Washing', 'Finishing', 'Dispatch'],
          active: 2,
          card: {
            title: 'Example: Lot 2417 · Denim jeans',
            lines: [
              { text: 'Stage: Stitching' },
              { text: 'Width shortage logged at cutting', warn: true },
              { text: 'End-bit fabric recorded', warn: true },
              { text: 'Cost vs budget: on track' },
            ],
          },
          categories: ['Shirts', 'Trousers', 'Jeans', 'Kidswear', 'Womenswear', 'Retail & wholesale'],
        },
      ],
    },
    {
      tone: 'soft',
      eyebrow: 'Key capabilities',
      title: 'Features that make operations run smoothly',
      blocks: [
        {
          type: 'cards',
          variant: 'icon',
          cols: 3,
          items: [
            { icon: 'search', title: 'Find the causes of fabric wastage', body: 'Record whether waste comes from width shortage or fabric damage, at each stage of the process.' },
            { icon: 'crosshair', title: 'Live lot status', body: 'See instantly whether a lot is in cutting, stitching, kaja and buttoning, or any other stage.' },
            { icon: 'trendDown', title: 'Control production wastage', body: 'Track and reduce width shortage, cutting losses and end-bit fabric at every step.' },
            { icon: 'bell', title: 'Minimum-stock alerts', body: 'SMS and email alerts when raw material falls below minimum, so you can buy in time.' },
            { icon: 'fileCheck', title: 'Less paperwork and labour cost', body: 'Automated processes and easy tracking cut manual effort, and lower wastage lifts profit.' },
            { icon: 'briefcase', title: 'Job-work management', body: 'Follow fabric and garments sent to job-workers, with their process status and costs.' },
          ],
        },
        {
          type: 'cards',
          variant: 'left',
          cols: 4,
          heading: 'Integrated modules',
          items: [
            { title: 'Fabric & garment production', body: 'Planning, stage tracking and costing' },
            { title: 'Inventory, sales & accounting', body: 'For retail and wholesale operations' },
            { title: 'HR, attendance & payroll', body: 'Monthly, weekly or daily wage calculation' },
            { title: 'Sales force mobile app', body: 'Android app to track field marketing teams' },
            { title: 'Distribution & supplier management', body: 'Vendors, rates and dispatch' },
            { title: 'Billing', body: 'Fast, accurate invoicing' },
            { title: 'CRM', body: 'Customers, orders and follow-ups' },
            { title: 'Analytics & dashboards', body: 'Flexible reports for faster decisions' },
          ],
        },
      ],
    },
    {
      tone: 'dark',
      eyebrow: 'The results',
      title: 'What manufacturers gain',
      blocks: [
        {
          type: 'cards',
          variant: 'top',
          cols: 5,
          items: [
            { title: 'Real-time business information', body: 'Collaborate online across every factory and location.' },
            { title: 'Lower production cost', body: 'Production tracking raises output and prevents delays.' },
            { title: 'Control of materials and cost', body: 'Simple costing with budget controls cuts material waste.' },
            { title: 'Better inventory', body: 'Better material use and more value from existing stock.' },
            { title: 'Sharper decisions', body: 'Flexible dashboards and reports for management.' },
          ],
        },
      ],
    },
    {
      id: 'excellence',
      eyebrow: 'Operational excellence',
      title: 'Beyond ERP: a culture of quality, safety and improvement',
      lead: 'For every kind of manufacturer, including auto components, engineering, process industries and textiles, we build the systems and habits that keep performance improving.',
      blocks: [
        {
          type: 'cards',
          variant: 'top',
          cols: 3,
          items: [
            { tag: 'Lean Six Sigma', title: 'Process improvement', body: 'Value-stream mapping, waste elimination and accredited Green and Yellow Belt programs for your teams.' },
            { tag: 'CirclX', title: 'Quality circles & zero defect', body: 'A digital platform that runs quality circles and zero-defect programs across shifts and plants.' },
            { tag: 'Audit.ai', title: 'ISO systems & audits', body: 'ISO 9001 and related management systems, with digital audit planning and closure of findings.' },
            {
              tag: 'BSafe.ai',
              title: 'Industrial safety',
              body: 'Permit-to-work, lockout/tagout (LOTO), confined-space safety and incident management.',
              link: { label: 'EHS & industrial safety', to: '/industries/ehs' },
            },
            { tag: 'ESG', title: 'Sustainability reporting', body: 'Energy, emissions and ESG data for buyers, lenders and regulators.' },
            { tag: 'LearnXG', title: 'Workforce skilling', body: 'Operator training, SOP e-learning and certification on the shop floor.' },
          ],
        },
      ],
    },
    {
      tone: 'soft',
      eyebrow: 'Who we work with',
      title: 'Manufacturers of every size',
      blocks: [
        {
          type: 'cards',
          variant: 'plain',
          cols: 3,
          items: [
            { title: 'Garment & apparel makers', body: 'From single units to multi-plant exporters' },
            { title: 'Textile mills & processors', body: 'Fabric production, dyeing and finishing' },
            { title: 'Job-work & contract units', body: 'Stitching, embroidery and washing partners' },
            { title: 'Auto & engineering', body: 'Components, valves and precision parts' },
            { title: 'Process industries', body: 'Steel, cement, chemicals and pharma' },
            { title: 'Retail & wholesale brands', body: 'Inventory, distribution and billing' },
          ],
        },
      ],
    },
  ],
  cta: {
    title: 'See where your factory is losing money',
    body: 'Book a Textile ERP demo, or start with a shop-floor diagnostic of your wastage, flow and quality.',
    primary: { label: 'Request a Textile ERP demo', to: '/contact' },
    secondary: { label: 'Book a shop-floor diagnostic', to: '/contact' },
  },
}
