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

const project = (title, tag, layout) => ({
  title,
  tag,
  description: LOREM,
  shots: layout.map(shot),
})

// IPDC deposit portal (Figma 1405:5648): real screens and captions
const IPDC = '/assets/work/ipdc/'
const ipdc = {
  ...project('IPDC', 'Fintech Platform', []),
  preview: IPDC + '03-mobile-schemes.jpg',
  shots: [
    ['wide', '01-portal.jpg', 'Every product, one screen.', ' The portal opens on IPDC’s savings and loan products, with the customer’s running schemes listed just below, so checking an existing plan or starting a new one is only a click away.'],
    ['wide', '02-journey-map.png', 'Mapping the journey first.', ' Before drawing any screen, we charted every path from login to activation, including OTP checks, the three-part application and payment, to spot where people were most likely to drop off.'],
    ['narrow', '03-mobile-schemes.jpg', 'Built for small screens too.', ' Customers can follow their active schemes and upcoming installments from their phone, with nothing cut from the desktop view.'],
    ['wide', '04-campaign.jpg', 'Campaign visuals for launch.', ' Alongside the product, a set of social and display creatives in IPDC’s pink invites people to open a deposit account online instead of queuing at a branch, each one leading straight into the sign-up flow.'],
    ['wide', '05-application.png', 'Applying, one step at a time.', ' The application is broken into amount and branch, personal details and a final review. A progress bar keeps people oriented, and drafts are kept automatically if they step away.'],
    ['narrow', '06-sponsored.jpg', 'Sponsored posts in context.', ' Promotions set up by the IPDC team appear inside the customer portal, right where users are already browsing products.'],
    ['wide', '07-dashboard.png', 'A control room for IPDC.', ' The internal dashboard brings user counts, revenue, popular schemes and recent activity into one view, and lets staff launch sponsored content and push alerts for a chosen audience.'],
    ['narrow', '08-confirmation.jpg', 'A clear finish line.', ' Once payment goes through, a confirmation screen welcomes the customer and lays out the new scheme with its installment schedule.'],
    ['wide', '09-profile-forms.png', 'Less typing, fewer mistakes.', ' Profile data carries over on its own. Nominee info, ID documents and FATCA answers each get a separate tab, with bilingual name fields, camera or file upload and quick Yes/No switches.'],
    ['narrow', '10-mobile-apply.jpg', 'Open a deposit on the go.', ' The mobile layout keeps the whole application within thumb reach, so customers can start a new account wherever they are.'],
  ].map(([size, file, lead, rest]) => ({ size, src: IPDC + file, lead, rest })),
}

// Case studies (list design: Figma 1405:9259); tags as in the design
export const projects = [
  // preview: the picture that pops up while hovering the row (Figma 1405:10864)
  { ...project('UBIX Platform Design', 'Data Scientist Platform', LAYOUT_A), preview: '/assets/work/ubix/platform-preview.jpg' },
  project('UBIX IMU', 'Data Scientist Platform', LAYOUT_B),
  project('UBIX OASIS', 'Data Scientist Platform', LAYOUT_B),
  project('HeartStamp Platform Design', 'Data Scientist Platform', LAYOUT_A),
  project('HeartStamp iOS Design', 'Greetings Card Platform', LAYOUT_B),
  project('NeuroGym - Brain-A-Thon', 'brain-training Platform', LAYOUT_B),
  project('Innercise mobile app', 'Brain-training app', LAYOUT_B),
  ipdc,
  project('Prime Bank', 'Fintech Platform', LAYOUT_B),
  project('Guidally eSim', 'Website Design', LAYOUT_B),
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
