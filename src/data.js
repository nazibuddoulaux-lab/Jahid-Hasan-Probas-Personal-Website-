// All page copy and links live here, so they can be edited without touching layout code.

// Links the design doesn't specify yet are left as null: the text shows, but isn't clickable.
// Paste a URL (or a file path such as '/resume.pdf') between quotes to switch one on.
export const links = {
  bookACall: 'mailto:jhprobas@gmail.com?subject=Book%20a%20call',
  resume: null,
  linkedin: null,
  instagram: null,
  behance: null,
  zentra: null,
}

export const email = 'jhprobas@gmail.com'

export const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'About Me', href: '#about' },
  { label: 'Resume', href: links.resume },
]

const CAPTION = "A few of the teams I've had the chance to work with."

export const work = {
  innercise: { id: 'innercise', title: 'Innercise App', text: CAPTION, image: '/assets/work-innercise.png' },
  ipdc: { id: 'ipdc', title: 'IPDC Finance', text: CAPTION, image: '/assets/work-ipdc.png' },
  healio: { id: 'healio', title: 'Healio: Branding & Product Design', text: CAPTION, image: '/assets/work-healio.png' },
  ubix: { id: 'ubix', title: 'UBIX Platform', text: CAPTION, image: '/assets/work-ubix.png' },
}

export const services = [
  { id: 'product', title: 'Product Design', text: CAPTION, image: '/assets/help-product.png' },
  { id: 'saas', title: 'SAAS & Design System', text: CAPTION, image: '/assets/help-saas.png' },
  { id: 'brand', title: 'Graphics & Brand Identity', text: CAPTION, image: '/assets/help-brand.png' },
]

export const featuredQuote = {
  text: 'They brought incredible value to our agency marketplace. With a focus on usability and scalability, they crafted a design system that allows us to easily onboard new agencies',
  name: 'Jack Borie',
  role: 'CMO, UBIX Labs',
  image: '/assets/testimonial.png',
}

const CLARITY =
  "They brought clarity and sophistication to our marketplace design. Now, clients can effortlessly connect with agencies, creating a smoother experience and driving better engagement. We couldn't be happier with the outcome."
const CONCEPT =
  'From initial concept to final design, they were instrumental in shaping a cohesive, user-friendly platform. Their expertise in marketplace dynamics helped us attract more clients and agencies alike. A game-changer for PartnerMarket!'

export const quotes = [
  { name: 'Donald Trump', role: 'CEO, UBIX Labs', text: CLARITY },
  { name: 'Grace Bell', role: 'CEO, UBIX Labs', text: CLARITY },
  {
    name: 'Noah Kim',
    role: 'CEO, UBIX Labs',
    text: 'Their design transformed our user journey. The platform is now clean, efficient, and visually appealing, making it easier for clients to find the right agencies. Their insights on scalability were a huge plus for our team.',
  },
  { name: 'Emily Nguyen', role: 'CEO, UBIX Labs', text: CONCEPT },
  { name: 'John Abraham', role: 'CEO, UBIX Labs', text: CONCEPT },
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
      { label: 'Innercise App', href: '#innercise' },
      { label: 'IPDC Finance', href: '#ipdc' },
      { label: 'Healio', href: '#healio' },
      { label: 'Zentra Medtech', href: links.zentra },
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
