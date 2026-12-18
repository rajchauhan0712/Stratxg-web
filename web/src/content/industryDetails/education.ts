import type { IndustryDetail } from './types'

export const education: IndustryDetail = {
  slug: 'education',
  cardId: 'education',
  crumb: 'Education & Learning',
  seo: {
    title: 'Custom E-Learning, LMS & Digital Academies | StratXG Education',
    description:
      'StratXG designs custom e-learning, explainer videos, learning platforms and certification academies for organisations in India and worldwide, powered by the LearnXG learning platform.',
  },
  hero: {
    eyebrow: 'Education & Learning',
    title: 'Learning that engages, scales and changes how people work',
    lead: 'We design custom e-learning, explainer videos, learning platforms and certification academies for organisations in India and worldwide, built around the results your business needs.',
    background: '/images/bg/03.jpg',
    primary: { label: 'Request a sample module', to: '/contact' },
    secondary: { label: 'Browse our course library', to: '#library' },
  },
  sections: [
    {
      eyebrow: 'Who we serve',
      title: 'Learning solutions for every kind of learner',
      lead: 'Whether you are training a workforce, running a school or scaling a skilling program, we turn your expertise into learning that people finish and apply.',
      blocks: [
        {
          type: 'cards',
          variant: 'top',
          cols: 4,
          items: [
            { title: 'Corporates & L&D teams', body: 'Onboarding, product, sales, compliance and leadership training at scale.' },
            { title: 'Schools & institutions', body: 'K-12 digital content, school management and blended learning.' },
            { title: 'Skill academies & trainers', body: 'Digital academies, certification programs and student lifecycle platforms.' },
            { title: 'Government & CSR programs', body: 'Multilingual skilling and awareness programs that reach learners across regions.' },
          ],
        },
      ],
    },
    {
      id: 'services',
      tone: 'soft',
      eyebrow: 'What we do',
      title: 'End-to-end learning services',
      blocks: [
        {
          type: 'cards',
          variant: 'icon',
          cols: 3,
          items: [
            { icon: 'compass', title: 'Learning strategy & consulting', body: 'We start with the business goal, then design the learning that gets you there.', list: ['Training needs and skill-gap analysis', 'Curriculum and capability framework design', 'Blended learning and rollout planning'] },
            { icon: 'monitor', title: 'Custom e-learning & mobile courses', body: 'Interactive, scenario-based courses designed for your learners and your content.', list: ['SCORM-compliant modules for any LMS', 'Mobile-first microlearning and learning nuggets', 'Case studies, simulations and assessments'] },
            { icon: 'panels', title: 'Learning technology', body: 'Platforms that deliver, track and certify learning, and remove paper from training operations.', list: ['LearnXG LMS and custom learning portals', 'Learning apps and online assessment systems', 'Digitising paper-based training processes'] },
            { icon: 'play', title: 'Animated explainer videos', body: 'Short, engaging videos of 2 to 5 minutes that make complex ideas simple.', list: ['Sales training and product education', 'Internal communication and change messages', 'Corporate and profile showcase videos'] },
            { icon: 'languages', title: 'Translation, voice-over & localisation', body: 'Reach every learner in their own language, with content adapted for local context.', list: ['Translation into multiple Indian and global languages', 'Professional audio recording and voice-over', 'Cultural localisation of examples and visuals'] },
            { icon: 'graduation', title: 'Digital academies & certification', body: 'Branded academies that run your certification programs end to end.', list: ['Accredited Lean Six Sigma certification', 'Program design, assessments and certificates', 'Student lifecycle and batch management'], link: { label: 'StratXG Academy', to: '/academy' } },
          ],
        },
      ],
    },
    {
      blocks: [
        {
          type: 'feature',
          intro: {
            eyebrow: 'Our platform',
            title: 'Powered by LearnXG',
            lead: "LearnXG is StratXG's own learning management platform. It deploys your courses, academies and certification programs quickly, under your brand.",
            paragraphs: [
              'Because we build both the content and the platform, your learning goes live faster, integrates cleanly and keeps improving with learner data.',
            ],
            link: { label: 'Visit learnxg.com', to: 'https://learnxg.com' },
          },
          aside: {
            type: 'tiles',
            cols: 2,
            items: [
              { title: 'SCORM support', body: 'Runs SCORM 1.2 and 2004 courses, ours or third-party' },
              { title: 'Role-based access', body: 'Separate views for learners, trainers, managers and admins' },
              { title: 'Assessments & certificates', body: 'Quizzes, final exams and automatic certification' },
              { title: 'Progress analytics', body: 'Completion, scores and engagement dashboards' },
              { title: 'Mobile-ready', body: 'Learn anywhere on phone, tablet or desktop' },
              { title: 'Your brand', body: 'White-label academies for organisations and institutions' },
            ],
          },
        },
      ],
    },
    {
      id: 'library',
      tone: 'dark',
      eyebrow: 'Ready to deploy',
      title: 'Our course library',
      lead: 'Proven programs, built with Indian industry case studies, that we can deploy on your LMS or ours and tailor to your organisation.',
      blocks: [
        {
          type: 'cards',
          variant: 'left',
          cols: 3,
          items: [
            { tag: 'Quality & Excellence', title: 'Lean Six Sigma Yellow & Green Belt', body: 'Globally accredited certification with case studies and project work.' },
            { tag: 'Project Management', title: 'Project Management Fundamentals', body: 'PMBOK-aligned program, plus Fundamentals of Industrial Projects & Tools.' },
            { tag: 'Innovation', title: 'Design Thinking', body: 'Human-centred problem solving and structured innovation methods.' },
            { tag: 'Sustainability', title: 'ESG & Sustainability', body: 'ESG fundamentals, reporting and practices for business teams.' },
            { tag: 'Safety & Compliance', title: 'EHS, PoSH & Workplace Compliance', body: 'Safety awareness, prevention of sexual harassment (PoSH) and regulatory training.' },
            { tag: 'Life Sciences', title: 'Pharma Quality & GMP', body: 'Failure investigation and RCA, audit readiness and equipment cleaning.' },
            { tag: 'Healthcare', title: 'Biomedical Waste & Infection Control', body: 'Awareness and certification for healthcare staff.' },
            { tag: 'Digital Skills', title: 'Data Science, Analytics & Advanced Excel', body: 'Practical, tool-based programs for data-driven decisions.' },
            { tag: 'People Skills', title: 'Digital HR, Emotional Intelligence & Relationship Management', body: 'Behavioural and functional programs for managers and teams.' },
          ],
        },
      ],
    },
    {
      eyebrow: 'How we build',
      title: 'A lean, fast development process',
      lead: 'We apply Lean principles to course development, which keeps quality high and delivery quick.',
      blocks: [
        {
          type: 'steps',
          items: [
            { title: 'Analyse', body: 'Learners, goals and skill gaps' },
            { title: 'Design', body: 'Storyboards, scripts and assessments' },
            { title: 'Develop', body: 'Interactivity, animation and voice-over' },
            { title: 'Deploy', body: 'LMS launch, testing and learner onboarding' },
            { title: 'Measure', body: 'Completion, scores and on-the-job impact' },
          ],
        },
      ],
    },
    {
      tone: 'soft',
      eyebrow: 'Why StratXG',
      title: 'What sets our learning practice apart',
      blocks: [
        {
          type: 'cards',
          variant: 'plain',
          cols: 3,
          items: [
            { tag: '01', title: 'Experienced people', body: 'Instructional designers, subject experts and animators who bring real industry knowledge and skills.' },
            { tag: '02', title: 'Capacity to scale', body: 'The team strength to deliver large course libraries and multilingual rollouts on schedule.' },
            { tag: '03', title: 'Lean-based process', body: 'A proven, waste-free development process that keeps quality consistent.' },
            { tag: '04', title: 'Speed of delivery', body: 'Efficient production and a ready course library shorten time to launch.' },
            { tag: '05', title: 'Innovation and agility', body: 'New formats, tools and technologies, adopted quickly as your needs change.' },
            { tag: '06', title: 'Focused on learner outcomes', body: 'Learning designed for the end learner, so it builds a lasting advantage for your organisation.' },
          ],
        },
      ],
    },
  ],
  cta: {
    title: 'Ready to build learning that works?',
    body: "Tell us about your learners and goals. We'll share a sample module and a plan to take your program live.",
    primary: { label: 'Request a sample module', to: '/contact' },
    secondary: { label: 'Book a LearnXG demo', to: '/contact' },
  },
}
