// All page copy lives here so it can be edited without touching layout code.

const LOREM =
  'Enthusiastically optimize functional synergy after distinctive models. Rapidiously engineer open-source niches vis-a-vis reliable methods of empowerment. Interactively target e-business solutions before enterprise-wide manufactured products. Dynamically.'

const CAPTION_LEAD = 'Enthusiastically optimize functional synergy after'
const CAPTION_LONG =
  ' distinctive models. Rapidiously engineer open-source niches vis-a-vis reliable methods of empowerment. Interactively target e-business solutions before enterprise-wide manufactured products. Dynamically.'
const CAPTION_SHORT =
  ' distinctive models. Rapidiously engineer open-source niches vis-a-vis reliable methods of empowerment. Interactively target'

// Gallery widths in the design: wide = 517px, narrow = 302px
const LAYOUT_A = ['wide', 'wide', 'wide', 'narrow']
const LAYOUT_B = ['wide', 'narrow', 'wide', 'wide']

const shot = (size) => ({
  size,
  lead: CAPTION_LEAD,
  rest: size === 'wide' ? CAPTION_LONG : CAPTION_SHORT,
})

const project = (title, layout, tinted) => ({
  title,
  description: LOREM,
  tag: 'Data Scientist Platform',
  tinted,
  shots: layout.map(shot),
})

export const projects = [
  project('UBIX Platform Design', LAYOUT_A, false),
  project('UBIX IMU', LAYOUT_B, true),
  project('UBIX OASIS', LAYOUT_B, true),
  project('HeartStamp Platform Design', LAYOUT_A, false),
  project('HeartStamp iOS Design', LAYOUT_B, true),
  project('NeuroGym - Brain-A-Thon', LAYOUT_B, true),
  project('Innercise mobile app', LAYOUT_B, true),
  project('IPDC', LAYOUT_B, true),
  project('Prime Bank', LAYOUT_B, true),
  project('Guidally eSim', LAYOUT_B, true),
]

export const partnerCards = [
  {
    title: 'ABC Tech Solutions',
    text: 'A leading technology firm that trusted DigitX to develop their responsive website, showcasing their cutting-edge products and services.',
    logo: '/assets/card-logo-1.svg',
  },
  {
    title: 'GreenEarth Eco Store',
    text: 'DigitX collaborated with GreenEarth Eco Store to create an engaging e-commerce platform that promotes sustainable living and eco-friendly products.',
    logo: '/assets/card-logo-2.svg',
  },
  {
    title: 'HealthTech Innovations',
    text: 'DigitX developed a user-centric mobile app for HealthTech Innovations, helping them revolutionize the way people track and manage their health.',
    logo: '/assets/card-logo-3.svg',
  },
]

export const reviews = [
  {
    name: 'Ryan Lee',
    text: 'Their approach to our marketplace redesign was spot-on. They crafted a solution that accommodates our platform’s growth while providing an intuitive experience for users.',
  },
  {
    name: 'Grace Bell',
    text: "They brought clarity and sophistication to our marketplace design. Now, clients can effortlessly connect with agencies, creating a smoother experience and driving better engagement. We couldn't be happier with the outcome.",
  },
  {
    name: 'Noah Kim',
    text: 'Their design transformed our user journey. The platform is now clean, efficient, and visually appealing, making it easier for clients to find the right agencies. Their insights on scalability were a huge plus for our team.',
  },
  {
    name: 'Emily Nguyen',
    text: 'From initial concept to final design, they were instrumental in shaping a cohesive, user-friendly platform. Their expertise in marketplace dynamics helped us attract more clients and agencies alike. A game-changer for PartnerMarket!',
  },
]

const FAQ_ANSWER = [
  'Yes, new mockups are released every month.',
  'The goal of Superdope is to release high-end mockups constantly so you can never run out of mockup ideas to showcase your app or your designs.',
]

export const faqs = [
  { q: 'Do you release new mockups often?', a: FAQ_ANSWER },
  { q: 'Is Superdope free?', a: FAQ_ANSWER },
  { q: 'Can I use Superdope for commercial use?', a: FAQ_ANSWER },
  { q: 'Can I cancel my subscription anytime?', a: FAQ_ANSWER },
  { q: 'Can I cancel my subscription anytime?', a: FAQ_ANSWER },
  { q: 'Can I cancel my subscription anytime?', a: FAQ_ANSWER },
  { q: 'Can I cancel my subscription anytime?', a: FAQ_ANSWER },
]

export const socials = [
  { label: 'Instagram', icon: '/assets/social-instagram.svg', href: '#', w: 24 },
  { label: 'Linkedin', icon: '/assets/social-linkedin.svg', href: '#', w: 26 },
  { label: 'Pinterest', icon: '/assets/social-pinterest.svg', href: '#', w: 24 },
  { label: 'Medium', icon: '/assets/social-medium.svg', href: '#', w: 24 },
]

export const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Why me', href: '#why-me' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]
