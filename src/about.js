// Everything written on the About Me page (About.jsx).

export const bio =
  'I’m Probas, a senior product designer. I enjoy playing with ideas, pixels and problems, and turning all that fun into products that feel simple.'

// image: a file in public/assets/about. crop: which part of a tall picture shows, from 0% (top) to 100% (bottom)
// about, includes: the popup that opens from the card. The first half of the list is its left column.
export const services = [
  {
    name: 'Website & App',
    text: 'Websites, web apps and mobile apps that turn visitors into loyal users.',
    image: 'website-app',
    about: 'I design websites and apps from the first idea to the final screen. I find out what people need, plan the flow and make every screen easy to use.',
    includes: [
      ['Website', 'Landing pages, company sites and sales funnels'],
      ['Web app', 'Portals and tools that run in the browser'],
      ['iOS app', 'iPhone and iPad apps, ready for the App Store'],
      ['Android app', 'Apps that work well on many screen sizes'],
      ['User research', 'Interviews, surveys and competitor checks'],
      ['Wireframe & prototype', 'Clickable drafts to try an idea early'],
      ['User interface', 'Final screens, icons, colours and states'],
      ['Usability testing', 'Watching real people use it, then fixing it'],
    ],
  },
  {
    name: 'SaaS & Design System',
    text: 'Design systems that keep your team consistent while the product grows.',
    image: 'saas-design-system',
    crop: '12%',
    about: 'I design SaaS products that stay clear even when they do a lot. Then I build the design system behind them, so your team can grow it easily.',
    includes: [
      ['SaaS product design', 'Sign-up, settings, billing and daily tasks'],
      ['Dashboard & data', 'Charts and tables people can read quickly'],
      ['AI features', 'Chatbots, prompts and smart suggestions'],
      ['User flow', 'The shortest path from start to finish'],
      ['Colour, type & spacing', 'The basic rules every screen follows'],
      ['Component library', 'Buttons, forms and cards ready to reuse'],
      ['Guidelines', 'Simple notes on when to use what'],
      ['Developer handoff', 'Clean files, clear specs and quick answers'],
    ],
  },
  {
    name: 'Brand Identity',
    text: 'Logo, colour and type that make your product easy to know and remember.',
    image: 'brand-identity',
    crop: '15%',
    about: 'I give your product a look people can remember. It starts with the logo and grows into everything your customers see, on screen and in print.',
    includes: [
      ['Logo', 'Main logo, short logo and app icon'],
      ['Colour palette', 'Main and supporting colours that work together'],
      ['Typography', 'Fonts and sizes for web and print'],
      ['Brand guidelines', 'A clear guide so everyone uses it the same way'],
      ['Stationery', 'Business cards, letterheads and envelopes'],
      ['Packaging', 'Boxes and labels that carry the brand'],
      ['Pitch deck', 'Slides that explain your idea clearly'],
      ['Social & marketing', 'Posts, banners and ads in one style'],
    ],
  },
]

// now: the white dot
export const experience = [
  {
    place: 'UBIX.AI', years: '2023 – Now', role: 'Senior Product Designer', now: true,
    details: [
      'Launched 3 AI products in 8 months: IMU, OASIS and Pandora',
      'Built one design system for the whole platform',
      'Made AI analytics 41.5% more efficient with clearer data visuals',
    ],
  },
  {
    place: 'HeartStamp', years: '2026', role: 'Senior Product Designer, Consultant',
    details: [
      'Designed the AI iOS app, 250+ screens in 60 days',
      'Created the editor for cards, invitations and RSVPs',
      'Shaped Stampy, the AI assistant that makes a card from one prompt',
    ],
  },
  {
    place: 'NeuroGym', years: '2021 – 2023', role: 'UX/UI & Visual Designer',
    details: [
      'Rebuilt the design language, and revenue grew by 150%',
      'Designed funnels that brought 500,000+ leads in 2 months',
      'Took the Innercise iOS app from concept to App Store in 90 days',
    ],
  },
  {
    place: 'reBaked', years: '2020 – 2024', role: 'UX/UI Product Designer',
    details: [
      'Designed 4 products from start to finish',
      'Grew DataSource.ai traffic by 180%',
      'Doubled conversion on CrowdHack and BuidlFi',
    ],
  },
  {
    place: 'Pixorus Studio', years: '2018 – 2020', role: 'UX/UI & Visual Designer',
    details: [
      'Designed SaaS products for health, tech and finance clients',
      'Created brand identities and pitch decks',
    ],
  },
  {
    place: 'TrendyTheme', years: '2015 – 2018', role: 'Junior UX/UI Designer',
    details: ['Cut theme setup time by 30%', 'Raised NPS from 7.2 to 8.6'],
  },
  { place: 'Sonargaon University', years: '2015 – 2019', role: 'B.Sc. in Civil Engineering' },
  { place: 'National Institute of Engineering and Technology', years: '2011 – 2015', role: 'Diploma in Civil Engineering' },
]

export const questions = [
  { q: 'Tell us about yourself', a: ['I’m Probas, a senior product designer with 10+ years of experience. I’ve worked on finance, healthcare, brain training and AI products like IPDC, Healio, Innercise and UBIX. I love taking something complex and making it feel simple.'] },
  { q: 'So, why should we hire you?', a: ['You get one designer for the product, the design system and the brand, so everything fits together. I care about how it looks, but I care more about whether people can use it without thinking.'] },
  { q: 'What does your design process look like?', a: ['I start by learning about the users and agreeing on the main problem. Then I explore ideas with wireframes, turn the best one into final screens, test it with real people and hand off clean files.'] },
  { q: 'How do you work with a team?', a: ['I share work early, so nobody waits for a big reveal. I ask for feedback often, keep my files tidy and stay close to the developers until it’s live.'] },
  { q: 'How do you build design systems that scale?', a: ['I start small with colour, type and spacing, then build the parts the team uses every day. Each part gets a clear name and a simple rule, so new screens stay consistent.'] },
  { q: 'How do you use AI in your work?', a: ['I use tools like Claude and Gemini to explore ideas and get through the slow parts faster. The thinking and the final decisions are still mine.'] },
]
