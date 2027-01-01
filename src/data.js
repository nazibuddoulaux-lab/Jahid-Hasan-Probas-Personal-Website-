// All page copy and links live here, so they can be edited without touching layout code.

// Links the design doesn't specify yet are left as null: the text shows, but isn't clickable.
// Paste a URL (or a file path such as '/resume.pdf') between quotes to switch one on.
export const links = {
  bookACall: 'mailto:jhprobas@gmail.com?subject=Book%20a%20call',
  resume: '/assets/JH-Probas-Resume.pdf', // the file behind Download Resume; the page itself is resume.js
  linkedin: 'https://www.linkedin.com/in/jh-probas',
  instagram: null,
  behance: null,
}

export const email = 'jhprobas@gmail.com'

export const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'About Me', href: '#about' },
  { label: 'Resume', href: '#resume' },
]

// The icons under the hero. image: a file in public/assets/tools
export const tools = [
  { name: 'Claude', image: 'claude' },
  { name: 'Figma', image: 'figma' },
  { name: 'Photoshop', image: 'photoshop' },
  { name: 'Illustrator', image: 'illustrator' },
  { name: 'After Effects', image: 'after-effects' },
  { name: 'Gemini', image: 'gemini' },
  { name: 'Notion', image: 'notion' },
  { name: 'Jira', image: 'jira' },
  { name: 'ClickUp', image: 'clickup' },
]

// Each project is a row of cards, 424 or 648 (wide) pixels across.
// Clicking any card opens the project's details page, which is written in caseStudies.js.
const OPEN_CASE = 'Click to see the\nfull case study.'

export const projects = [
  {
    id: 'ipdc',
    title: 'IPDC Finance',
    intro: 'IPDC is a finance firm in Bangladesh. We designed its web portal.',
    cover: 'ipdc-4.jpg',
    cards: [
      { id: 'ipdc-1', image: 'ipdc-1.png', alt: '', text: 'IPDC is a finance firm in Bangladesh. We designed its web portal.' },
      { id: 'ipdc-2', image: 'ipdc-2.jpg', alt: 'Laptop resting on a grey armchair', wide: true },
      { id: 'ipdc-3', image: 'ipdc-3.jpg', alt: 'Hands holding a phone', text: 'Open a deposit account right from your phone.' },
      { id: 'ipdc-4', image: 'ipdc-4.jpg', alt: 'IPDC Finance project image' },
      { id: 'ipdc-5', image: 'ipdc-5.jpg', alt: '', text: OPEN_CASE, opensCase: true },
    ],
  },
  {
    id: 'innercise',
    title: 'Innercise App',
    intro: 'Innercise is a brain training app. We designed its mobile experience.',
    cover: 'innercise-2.jpg',
    cards: [
      { id: 'innercise-1', image: 'innercise-1.jpg', alt: '', text: 'Innercise is a brain training app. We designed its mobile experience.' },
      { id: 'innercise-2', image: 'innercise-2.jpg', alt: '', text: 'Train your mind in a few quiet minutes a day.', wide: true },
      { id: 'innercise-3', image: 'innercise-3.jpg', alt: 'App screen asking which areas of your health to improve' },
      { id: 'innercise-4', image: 'innercise-4.jpg', alt: 'Innercise project image', wide: true },
      { id: 'innercise-5', image: 'innercise-5.jpg', alt: '', text: OPEN_CASE, opensCase: true },
    ],
  },
  {
    id: 'healio',
    title: 'Healio Healthcare Platform',
    intro: 'Healio is a 24/7 healthcare platform. We designed its brand and UI.',
    cover: 'healio-4.jpg',
    cards: [
      { id: 'healio-1', image: 'healio-1.jpg', alt: 'Healio logo over a doctor holding a stethoscope', logo: 'healio-wordmark.svg', wide: true },
      { id: 'healio-2', image: 'healio-2.jpg', alt: '', text: 'Healio is a 24/7 healthcare platform. We designed its brand and UI.' },
      { id: 'healio-3', image: 'healio-3.jpg', alt: 'Hand holding a phone with a dashboard on screen' },
      { id: 'healio-4', image: 'healio-4.jpg', alt: 'Healio project image', wide: true },
      { id: 'healio-5', image: 'healio-5.jpg', alt: '', text: OPEN_CASE, opensCase: true },
    ],
  },
]

export const ubix = {
  id: 'ubix',
  title: 'UBIX Platform',
  intro: 'UBIX is a no code AI platform. We designed its product and website.',
  cover: 'ubix-4.jpg',
  cards: [
    { id: 'ubix-1', image: 'ubix-1.jpg', alt: '', text: 'UBIX is a no code AI platform. We designed its product and website.' },
    { id: 'ubix-2', image: 'ubix-2.jpg', alt: '', text: 'Making data science easier to use.', wide: true },
    { id: 'ubix-3', image: 'ubix-3.jpg', alt: 'Hand holding up an open laptop' },
    { id: 'ubix-4', image: 'ubix-4.jpg', alt: 'UBIX project image', wide: true },
    { id: 'ubix-5', image: 'ubix-5.jpg', alt: '', text: OPEN_CASE, opensCase: true },
  ],
}

// Not on the home page; opens from the Work page and the footer
export const zentra = {
  id: 'zentra',
  title: 'Zentra Medtech',
}

export const processSteps = [
  { name: 'Understand', text: 'Learn the users, the goal and the limits.' },
  { name: 'Define', text: 'Agree on the main problem to solve.' },
  { name: 'Ideate', text: 'Explore ideas fast with wireframes.' },
  { name: 'Final Mockup', text: 'Polish the best idea into final screens.', highlight: true },
  { name: 'Test', text: 'Watch real people use it, then fix it.' },
  { name: 'Approval', text: 'Review together and lock the design.' },
  { name: 'Delivery', text: 'Hand off clean files ready to build.' },
]

const CONCEPT =
  'From initial concept to final design, they were instrumental in shaping a cohesive, user-friendly platform. Their expertise in marketplace dynamics helped us attract more clients and agencies alike. A game-changer for PartnerMarket!'

// first: the one shown when the page opens. image: their photo; without one, a default avatar shows.
export const testimonials = [
  {
    name: 'Grace Bell',
    role: 'CEO, UBIX Labs',
    text: "They brought clarity and sophistication to our marketplace design. Now, clients can effortlessly connect with agencies, creating a smoother experience and driving better engagement. We couldn't be happier with the outcome.",
    image: '/assets/clients/grace-bell.jpg',
  },
  {
    name: 'Noah Kim',
    role: 'CEO, UBIX Labs',
    text: 'Their design transformed our user journey. The platform is now clean, efficient, and visually appealing, making it easier for clients to find the right agencies. Their insights on scalability were a huge plus for our team.',
    image: '/assets/clients/noah-kim.jpg',
  },
  { name: 'Emily Nguyen', role: 'CEO, UBIX Labs', text: CONCEPT, image: '/assets/clients/emily-nguyen.jpg' },
  {
    name: 'Jack Borie',
    role: 'CMO, UBIX Labs',
    text: 'They brought incredible value to our agency marketplace. With a focus on usability and scalability, they crafted a design system that allows us to easily onboard new agencies',
    image: '/assets/clients/jack-borie.jpg',
    first: true,
  },
  { name: 'John Abraham', role: 'CEO, UBIX Labs', text: CONCEPT, image: '/assets/clients/john-abraham.jpg' },
]

const ANSWER = [
  'Yes, new mockups are released every month.',
  'The goal of Superdope is to release high-end mockups constantly so you can never run out of mockup ideas to showcase your app or your designs.',
]

export const faqs = [
  { q: 'Do you release new mockups often?', a: ANSWER },
  { q: 'Is Superdope free?', a: ANSWER },
  { q: 'Can I use Superdope for commercial use?', a: ANSWER },
  { q: 'Can I cancel my subscription anytime?', a: ANSWER },
  { q: 'Can I cancel my subscription anytime?', a: ANSWER },
  { q: 'Can I cancel my subscription anytime?', a: ANSWER },
  { q: 'Can I cancel my subscription anytime?', a: ANSWER },
]

export const footerColumns = [
  {
    title: 'Case Studies',
    items: [
      { label: 'Innercise App', href: '#case/innercise' },
      { label: 'IPDC Finance', href: '#case/ipdc' },
      { label: 'Healio', href: '#case/healio' },
      { label: 'Zentra Medtech', href: '#case/zentra' },
    ],
  },
  {
    title: 'Follow Me',
    items: [
      { label: 'LinkedIn', href: links.linkedin },
      { label: 'Instagram', href: links.instagram },
      { label: 'Behance', href: links.behance },
    ],
  },
]
