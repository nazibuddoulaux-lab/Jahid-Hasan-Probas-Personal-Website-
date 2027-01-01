// The Work page: its texts, and the list of projects.

export const intro = {
  title: 'Work.',
  text: 'For 10+ years I’ve worked with finance firms, health platforms, AI startups and more. Sometimes I design the whole product. Sometimes I shape the brand, and often it’s both. Here’s some of what I can show.',
}

export const callToAction = {
  title: 'Have a product in mind?',
  text: 'Tell me what you’re building and what feels hard right now.',
}

// href: the page the row opens; without one it isn't clickable. A line break in text is a line break on large screens.
// images: the heights of its four pictures (id-1.webp to id-4.webp in public/assets/work-list), which are all 126 wide.
// services: shown instead of pictures.
export const workList = [
  { id: 'ipdc', name: 'IPDC Finance', text: 'Opening a deposit scheme from home, step by step', images: [84, 158, 84, 158], href: '#case/ipdc' },
  { id: 'innercise', name: 'Innercise', text: 'Mindset training, meditation and coaching in one app', images: [84, 158, 122, 158], href: '#case/innercise' },
  { id: 'healio', name: 'Healio', text: 'A brand and platform\nfor 24/7 healthcare', images: [127, 158, 98, 158], href: '#case/healio' },
  { id: 'zentra', name: 'Zentra Medtech', text: 'Making heart care\ntechnology feel human', images: [109, 158, 135, 158], href: '#case/zentra' },
  { id: 'ubix', name: 'UBIX.AI', text: 'Making data science easier to use, without code', images: [109, 158, 135, 158], href: '#case/ubix' },
  { id: 'ubix-imu', name: 'UBIX IMU', text: 'Finding and taking university courses in one place', services: 'Product design, AI experience, Sales funnel' },
  { id: 'ubix-oasis', name: 'UBIX OASIS', text: 'Connecting patients, doctors and health centers', services: 'Product design, AI experience, Sales funnel' },
  { id: 'heartstamp', name: 'HeartStamp', text: 'Turning one prompt\ninto a personal card', services: 'iOS app, AI assistant, Card editor, Checkout' },
  { id: 'brain-a-thon', name: 'Brain-A-Thon', text: 'Bringing more people into NeuroGym’s live event', services: 'Sales funnel, Landing pages, A/B testing' },
  { id: 'datasource', name: 'DataSource.ai', text: 'Giving an AI platform a clearer way in', services: 'Product design, Sales funnel, User research' },
  { id: 'prime-bank', name: 'Prime Bank', text: 'Digital banking for a\nbank in Bangladesh', services: 'Fintech platform design' },
  { id: 'guidally', name: 'Guidally', text: 'Helping travellers get an eSIM', services: 'Website design' },
]
