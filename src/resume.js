// Everything written on the Resume page (Resume.jsx).
// The Download Resume buttons give out public/assets/JH-Probas-Resume.pdf. After a change here, make that file again:
// run the site, then `node scripts/resume-pdf.mjs`.

export const intro = {
  name: 'JH Probas',
  role: 'Senior UX/UI Product Designer',
  text: 'Product designer with 10+ years across AI, FinTech, HealthTech, Web3 and crypto, focused on clear business goals and the right product problems, from first research to shipped UI. Built AI products at UBIX.AI, HeartStamp and DataSource.ai.',
  email: 'jhprobas01@gmail.com',
}

export const expertise = [
  'AI Product Design', 'AI-Accelerated Workflow', 'Generative & Conversational AI UX', 'Product Strategy', 'UX/UI Design',
  'User Research', 'Design Systems', 'Prototyping', 'iOS & Android Apps', 'B2B & B2C SaaS', 'HealthTech',
  'Web3, Blockchain & Crypto', 'Sales & Marketing Funnels', 'Data Visualization', 'A/B Testing',
]

// points: a line of text, or [line, [[name, text], …]] for a line with its own short list
export const jobs = [
  {
    role: 'Senior Product Designer', dates: 'Aug 2023 – Present',
    company: 'UBIX.AI (U2 Science Labs, Inc.), California, USA', type: 'Full-time', place: 'Remote',
    points: [
      'Sole senior designer, setting product direction with the CEO, CMO, VP Engineering and Data Science leads.',
      ['Launched 3 advanced AI products for UBIX.AI clients in just 8 months, all powered by the UBIX.AI platform:', [
        ['IMU.AI', 'AI-powered university platform that unifies course discovery and learning in one experience.'],
        ['OASIS.AI', 'AI health platform connecting patients, doctors and health centers in one care journey.'],
        ['Pandora.AI', 'AI tax platform for individuals and businesses (B2C) and for tax lawyers and firms (B2B).'],
      ]],
      'Designed 3 go-to-market funnels, one per product, engineered to turn first visits into sign-ups.',
      'Boosted AI analytics efficiency by 41.5% and data processing speed by 27% with redesigned data visualization.',
      'Lifted overall platform efficiency by 22% by embedding AI and Web3 capabilities into core workflows.',
      'Built and scaled one design system across AgenticSpace, SolutionSpace, ModelSpace and 30+ AI Action Models.',
      'Delivered a 10.5% ROI lift with data-driven marketing design and grew landing page engagement by 30%.',
      'Shipped an AI chatbot experience that raised user satisfaction by 15%.',
    ],
  },
  {
    role: 'Senior Product Designer (Consultant)', dates: 'Apr 2026 – Dec 2026',
    company: 'HeartStamp Inc., Las Vegas, USA', type: 'Part-time', place: 'Remote',
    points: [
      'Designed the AI-based iOS app end to end, shipping 250+ production screens in just 60 days.',
      'Created the AI-powered Advanced Editor for cards, invitations and RSVPs, in digital and print formats.',
      'Shaped the UX of “Stampy”, the AI assistant that turns a single prompt into a fully personalized card.',
      'Engineered checkout with bulk Direct Mail (CSV mapping) and gamified free shipping to lift order value.',
      'Scaled the product to 4 lines (printed and Digital 3D cards and invitations) plus RSVP and event tools.',
      'Shipped the first AI platform MVP on desktop and mobile web, partnering directly with the CEO and CMO.',
    ],
  },
  {
    role: 'UX/UI & Visual Designer', dates: 'May 2021 – Feb 2023',
    company: 'NeuroGym, California, USA', type: 'Full-time', place: 'Remote',
    points: [
      'Delivered record-breaking sales with brand-new funnel designs for Brain-A-Thon, BBC, WTGM and WTGP.',
      'Rebuilt the brand’s design language, driving 150% revenue growth and a 15.17% drop in refunds.',
      'Designed lead-generation funnels and landing pages that captured 500,000+ leads in 2 months.',
      'Took the Innercise™ iOS app MVP from Sketch concept to App Store launch in 90 days.',
      'Ran analytics-led A/B testing to sharpen funnel performance while cutting delivery time and cost.',
      'Partnered with marketing and engineering to ship high-stakes launch campaigns against tight deadlines.',
    ],
  },
  {
    role: 'UX/UI Product Designer', dates: 'Nov 2020 – May 2024',
    company: 'Ownership Economy Ltd. (reBaked), British Virgin Islands', type: 'Part-time', place: 'Remote',
    points: [
      'Designed 4 products end to end (DataSource.ai, CrowdHack, BuidlFi, AI-ModBot), lifting satisfaction by 31%.',
      'Reimagined the AI-driven DataSource.ai platform and funnel, growing traffic by 180%.',
      'Doubled conversion rates on the Web3 platforms CrowdHack and BuidlFi through focused UI/UX improvements.',
      'Ran user research, wireframing and rapid iteration cycles across all 4 products to sharpen usability.',
      'Launched websites and landing pages that drew 20,000+ users at launch; brand assets lifted engagement 30%.',
    ],
  },
  {
    role: 'UX/UI & Visual Designer', dates: 'Jul 2018 – Apr 2020',
    company: 'Pixorus Studio, Dhaka, Bangladesh', type: 'Full-time', place: 'On-site',
    points: [
      'Designed B2B SaaS products for health, tech and finance clients, simplifying complex workflows.',
      'Created brand identities, pitch decks and marketing assets, earning 100% client satisfaction.',
      'Led client communication and design handoff while supporting teammates through delivery.',
    ],
  },
  {
    role: 'Junior UX/UI Designer', dates: 'Sep 2015 – Jun 2018',
    company: 'TrendyTheme, Dhaka, Bangladesh', type: 'Part-time', place: 'Hybrid',
    points: [
      'Cut theme customization time by 30% through systematic usability improvements.',
      'Raised NPS from 7.2 to 8.6 by refining the theme setup and customization experience.',
      'Supported 6 WCAG AA compliant theme releases and contributed to the team’s design process.',
    ],
  },
]

export const education = [
  { role: 'B.Sc. in Civil Engineering', dates: '2015 – 2019', company: 'Sonargaon University (SU), Dhaka' },
  { role: 'Diploma in Civil Engineering', dates: '2011 – 2015', company: 'National Institute of Engineering and Technology, Dhaka' },
]

export const training = [
  { role: 'Full Stack Web Development (HTML, CSS, JavaScript)', dates: 'Feb 2023', company: 'Shikhbe Shobai' },
  { role: 'Product Design Mentorship (6 months)', dates: 'Jan 2021', company: 'Platoon V1' },
  { role: 'Graphic Design & Multimedia, Standard Basic Course (360 hrs)', dates: '2014 – 2015', company: 'Graphic Arts Institute' },
]

export const skills = [
  ['UX Research', 'User interviews, surveys, usability testing, competitive analysis, journey mapping, A/B testing'],
  ['Design', 'Web apps and SaaS, iOS and Android apps, landing pages, sales funnels, branding, pitch decks'],
  ['Systems', 'Wireframing, interactive prototyping, design systems, component libraries, R&D'],
  ['AI Workflow', 'Claude and other advanced AI tools across research, ideation, prototyping, content and handoff'],
  ['Tools & Tech', 'Sketch, HTML, CSS, JavaScript, Bootstrap'],
  ['Collaboration', 'Cross-functional leadership, stakeholder management, client and project management, Agile'],
  ['Languages', 'Bangla (Native), English (Fluent), Hindi (Fluent), German (A1, studying A2), Arabic (Reading)'],
  ['Clients', 'Prime Bank, IPDC Finance, Macrocosm, PCG, Phoenix Group Canada, Polkadex, Livo, ParaState'],
  ['Industries', 'AI/LLM, HealthTech, Web3, Blockchain & Crypto, FinTech, TaxTech, EdTech, eCommerce'],
]
