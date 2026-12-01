// Edit this file to update the content of your portfolio.
export const profile = {
  name: 'Nirmal B',
  role: 'B.Tech CSE Student',
  roles: ['Problem Solver', 'Deep Thinker', 'Ideation Consultant', 'UI/UX Designer', 'Event Organiser'],
  location: 'Chennai, India',
  photo: '/profile.jpg',
  intro:
    "A deep thinker and problem solver who loves analysing challenges, generating ideas and turning them into simple, practical solutions.",
  // Add your details below to enable the contact form and social links.
  // Email and phone are stored encoded and only decoded in the visitor's browser, so
  // spam bots scanning the site's code for addresses and numbers don't find them.
  // To change them, encode the new value in a browser console with btoa('value').
  email: atob('bmlybWFsYmFidTIwMDdAZ21haWwuY29t'),
  phone: atob('NzMwNTg5MTgzMw=='),
  linkedin: '', // e.g. 'https://www.linkedin.com/in/your-handle'
  github: '', // e.g. 'https://github.com/your-handle'
};

export const experience = [
  {
    company: 'Edoble',
    site: 'edoble.in',
    url: 'https://edoble.in',
    period: 'Present',
    roles: ['Ideation Consultant', 'UI/UX Designer'],
    summary:
      'Working with the Edoble team to shape product ideas and design the experiences around them, contributing to several of the company’s projects.',
    points: [
      'Generating, refining and validating ideas for new projects and features',
      'Designing user interfaces, user flows and prototypes',
      'Worked on several company projects, from early concept through to design',
    ],
  },
  {
    company: 'Freelance',
    site: '',
    url: '',
    period: 'Present',
    roles: ['Website Developer', 'UI/UX Designer'],
    summary:
      'Working independently with clients to design and build websites that look great, work smoothly and fit their goals.',
    points: [
      'Designing and developing responsive websites for clients',
      'Creating UI/UX designs, user flows and prototypes',
      'Turning client ideas into clear, user-friendly digital experiences',
    ],
  },
];

export const education = [
  {
    degree: 'B.Tech — Computer Science & Engineering',
    school: 'Hindustan Institute of Technology and Science (HITS)',
    place: 'Chennai',
    period: 'Currently pursuing',
    detail:
      'Building strong foundations in data structures, algorithms, software engineering and human-centred design.',
  },
];

export const skills = [
  {
    key: 'problem',
    title: 'Problem Solving',
    tag: 'Core strength',
    level: 90,
    text: 'Tackling challenges of any kind — in projects, teams or everyday life — by understanding the root cause and finding practical, effective solutions.',
    points: ['Root-cause thinking', 'Logical reasoning', 'Decision making', 'Practical solutions'],
  },
  {
    key: 'thinking',
    title: 'Deep Thinking',
    tag: 'Mindset',
    level: 88,
    text: 'Going beyond the surface — reflecting carefully, questioning assumptions and looking at a situation from every angle before acting.',
    points: ['Critical thinking', 'Questioning assumptions', 'Big-picture view', 'Reflection'],
  },
  {
    key: 'analysing',
    title: 'Analysing',
    tag: 'Analysis',
    level: 85,
    text: 'Breaking information down, spotting patterns and connecting the dots to turn raw facts into clear insights.',
    points: ['Pattern recognition', 'Breaking down problems', 'Evaluating options', 'Insight building'],
  },
  {
    key: 'ideation',
    title: 'Ideation Consultant',
    tag: 'Creativity',
    level: 87,
    text: 'Helping people and teams generate fresh ideas, shape them into workable concepts and choose the ones worth pursuing.',
    points: ['Brainstorming', 'Concept development', 'Creative strategy', 'Idea validation'],
  },
  {
    key: 'design',
    title: 'UI / UX Design',
    tag: 'Design',
    level: 80,
    text: 'Designing intuitive, accessible interfaces with a focus on clarity, user flow and visual polish.',
    points: ['Wireframing', 'Prototyping', 'User flows', 'Visual design'],
  },
  {
    key: 'events',
    title: 'Event Handling',
    tag: 'Leadership',
    level: 85,
    text: 'Planning and running events end to end — coordinating teams, managing timelines and keeping things calm under pressure.',
    points: ['Planning', 'Team coordination', 'Communication', 'On-the-day execution'],
  },
];

export const stats = [
  { value: 'CSE', label: 'B.Tech, HITS' },
  { value: '6', label: 'Core skill areas' },
  { value: '∞', label: 'Curiosity' },
];
