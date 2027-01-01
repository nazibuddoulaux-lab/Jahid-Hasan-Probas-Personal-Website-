// The case study pages (CaseStudy.jsx), from Figma (Section 1, node 25:4537). A project not listed here shows
// its intro, cover and "coming soon" instead.
//
// A page is a list of sections, each using any of these parts, shown in this order:
//   title      a heading; with "big", a large one across the page
//   text       a paragraph beside the title
//   list       [name, description] lines beside the title
//   rows       pictures: each row holds one or more, sized as in Figma [file, alt, width, height, options]
//   cards      small cards side by side [file, alt, name, description]
//   columns    [name, description] side by side; with "big", the names are larger
//   stats      [number, description] side by side
//   quote      { text, by, photo }
// Pictures are in public/assets/cases.

export const caseStudies = {
  innercise: {
    title: 'Innercise is a brain training app. We designed its mobile experience.',
    intro: 'Mindset training, meditation and business coaching in one app, made with NeuroGym.',
    cover: ['innercise-cover', 'Two phones showing the Innercise app', 1320, 752],
    facts: [
      ['Client', 'NeuroGym'],
      ['Role', 'Lead Product Designer'],
      ['Timeline', '180 days to MVP'],
      ['Live on', 'App Store and Google Play'],
    ],
    sections: [
      {
        title: 'Entrepreneurs were stressed, and the help was scattered.',
        text: 'No single app brought mindset training, guided meditation and business growth together at a price people could stick with.',
        list: [
          ['Missing context', 'Meditation apps did not talk about business.'],
          ['Too expensive', 'Business coaching was hard to afford.'],
          ['Scattered tools', 'People used a separate app for every goal.'],
        ],
      },
      {
        title: 'What users told us.',
        text: 'We asked our target audience what they wanted from a coaching and meditation app. Four patterns shaped the product.',
        rows: [[['innercise-survey', 'Survey results shown as bar charts', 1320, 857]]],
        columns: [
          ['Focus', 'Meditation that helps with energy and work.'],
          ['Coaching', 'Strong interest in business coaching.'],
          ['Weekly', 'Sessions to learn growth while they meditate.'],
          ['Lower price', 'Less than what coaching costs today.'],
        ],
      },
      {
        title: 'We reviewed 18+ apps.',
        text: 'We compared UI, UX, features, onboarding and pricing. None of them joined mindset training with practical business tools.',
        rows: [[['innercise-competitors', 'Board of screens collected from competing apps', 1320, 857]]],
      },
      {
        title: 'From pay first to value first.',
        text: 'The old onboarding asked for money before showing any value. We rebuilt it around how people really behave.',
        rows: [[
          ['innercise-flow-before', 'Flow chart of the old onboarding', 648, 471, { caption: ['Before', 'People had to pay before they could try anything.'], whole: true }],
          ['innercise-flow-after', 'Flow chart of the new onboarding', 648, 471, { caption: ['After', 'Explore first, then a 7 day free trial. No credit card needed.'], whole: true }],
        ]],
      },
      {
        title: 'Simple wireframes first.',
        text: 'We worked with the CEO, CTO and product team for weeks to agree on the structure before drawing the final screens.',
        rows: [[['innercise-wireframes', 'Wireframes with sticky notes', 1320, 728]]],
      },
      {
        title: 'Hundreds of screens, a few right answers.',
        text: 'We kept trying until the design felt right to users in testing and still spoke for the business.',
        rows: [
          [['innercise-explore-1', 'Screen designs on a monitor', 872, 500], ['innercise-explore-2', 'Screen designs side by side', 424, 500]],
          [['innercise-explore-3', 'Card designs on a monitor', 424, 500], ['innercise-explore-4', 'Many versions of the program cards', 872, 500]],
        ],
      },
      {
        title: 'A home that changes with your day.',
        text: 'Morning, afternoon, evening and night each get their own scene, so the app feels personal every time it opens.',
        rows: [
          [['innercise-home', 'The home screen in the morning, afternoon, evening and night', 1320, 857]],
          [['innercise-programs', 'Program screens', 648, 421], ['innercise-sign-in', 'Sign in and sign up screens', 648, 421]],
        ],
      },
      {
        title: 'One system for the whole app.',
        text: 'Colors, type and components live in one place. We handed everything to developers through Zeplin.',
        rows: [[['innercise-system', 'Design system with colors, buttons and form fields', 1320, 857]]],
      },
      {
        title: 'Results that speak for themselves.',
        big: true,
        stats: [
          ['#1', 'Health and mindset app on the iOS App Store'],
          ['4.9', 'Average rating on the App Store'],
          ['1.1K+', 'Reviews on the App Store'],
          ['180', 'Days from idea to tested MVP'],
        ],
      },
      {
        quote: {
          text: 'I’m proud of his attention to detail, communication with the team and dedication to delivering perfection in design.',
          photo: ['innercise-client', 'The client, smiling, in a dark suit', 424, 500],
        },
      },
      {
        title: 'The team behind it.',
        list: [
          ['Project Lead', 'Jack Borie'],
          ['Design Lead', 'Md Eftakher'],
          ['Product Design', 'Jh Probas'],
          ['Audio Design', 'Carlos'],
          ['Copywriting', 'Matt Duffet'],
          ['Development', 'In house team'],
        ],
      },
    ],
  },

  ipdc: {
    title: 'IPDC is a finance firm in Bangladesh. We designed its web portal.',
    intro: 'Open a deposit scheme from home in a few guided steps, without visiting a branch.',
    cover: ['ipdc-cover', 'Laptop on a wooden table showing the IPDC portal', 1320, 836],
    facts: [
      ['Client', 'IPDC Finance'],
      ['Agency', 'Pixorus Studio'],
      ['Role', 'Product Designer'],
      ['Platform', 'Responsive web app'],
    ],
    sections: [
      {
        title: 'One long, tiring form.',
        text: 'A deposit scheme needs a lot of information: amount, product, branch, nominee, documents and tax forms. Online, that gets tiring fast.',
        list: [
          ['Too much at once', 'Nominee, documents and tax questions are hard to finish in one go.'],
          ['Lost progress', 'If someone leaves halfway, starting from zero can lose them.'],
          ['Two audiences', 'Customers need a simple flow. The IPDC team needs a clear view.'],
        ],
      },
      {
        title: 'From sign up to payment.',
        text: 'We mapped the whole customer journey first, then planned an admin panel for the IPDC team.',
        rows: [[['ipdc-flow', 'User flow chart from sign up to payment', 1320, 818]]],
      },
      {
        title: 'A short, familiar way in.',
        text: 'Sign in with email or phone and confirm with a code. Every active scheme is right there after that.',
        rows: [
          [['ipdc-login', 'Login and sign up screens', 1320, 552]],
          [['ipdc-login-laptop', 'Login screen on a laptop', 648, 780], ['ipdc-schemes-phone', 'Current schemes on a phone', 648, 780]],
        ],
      },
      {
        title: 'Three steps, saved as you go.',
        text: 'A step tracker shows what is left, and every change saves by itself. Customers can leave and come back anytime.',
        rows: [[['ipdc-builder', 'Scheme builder screens', 1320, 836]]],
      },
      {
        title: 'Long forms, broken into small parts.',
        text: 'Account info is already filled in, so people only confirm it. Nominee, documents and tax questions each get their own tab.',
        rows: [
          [['ipdc-details', 'Personal details screens', 1320, 990]],
          [['ipdc-details-phone', 'Personal information on a phone', 648, 780], ['ipdc-scheme-phone', 'Scheme information on a phone', 648, 780]],
        ],
      },
      {
        title: 'Review once, pay your way.',
        text: 'One page shows the scheme, personal info and documents before payment. The last screen confirms the new scheme.',
        rows: [
          [['ipdc-confirmation', 'Confirmation screen', 1320, 836]],
          [['ipdc-payment-tablet', 'Payment screen on a tablet', 648, 780], ['ipdc-confirmation-desktop', 'Confirmation screen on a desktop monitor', 648, 780]],
        ],
      },
      {
        title: 'One dashboard for the IPDC team.',
        text: 'The team can follow users and schemes, share sponsored posts and send notifications from one place.',
        rows: [
          [['ipdc-admin', 'Admin dashboard on a laptop held up against the sky', 1320, 836]],
          [['ipdc-dashboard', 'Dashboard with charts', 648, 486], ['ipdc-notification', 'Push notification screen on a laptop', 648, 486]],
        ],
      },
      {
        title: 'The whole deposit journey, online.',
        big: true,
        stats: [
          ['3', 'Steps to open a deposit scheme'],
          ['30+', 'Screens, from sign up to payment'],
          ['2', 'Products, a customer portal and an admin panel'],
          ['2026', 'Refreshed with a cleaner design system'],
        ],
      },
    ],
  },

  healio: {
    title: 'Healio is a 24/7 healthcare platform. We designed its brand and UI.',
    intro: 'Book a visit, see your records and talk to a doctor from anywhere.',
    cover: ['healio-cover', 'Person using the Healio dashboard on a tablet', 1320, 836],
    facts: [
      ['Project', 'Freelance'],
      ['Role', 'Product Designer'],
      ['Platform', 'Web and mobile'],
      ['Timeline', 'March to June 2022'],
    ],
    sections: [
      {
        title: 'Everything in one place.',
        text: 'Patients wanted one simple app to reach a doctor, order medicine and get help in an emergency.',
        list: [
          ['Reach a doctor', 'See who is free by day, then book a visit or start a chat.'],
          ['Order medicine', 'Medicine sits next to cases and reports in the same menu.'],
          ['Call an ambulance', 'The emergency button stays at the top of the dashboard.'],
        ],
      },
      {
        quote: {
          text: 'I’d love an app that makes it easy to reach doctors, order medicine, and call an ambulance, all in one place.',
          by: 'Nico Williams, Developer',
          photo: ['healio-user', 'Nico Williams', 424, 500],
        },
      },
      {
        title: 'Patients first, with doctors close by.',
        big: true,
        stats: [
          ['78%', 'Patients looking after their own health'],
          ['22%', 'Doctors and pharmacists'],
          ['60%', 'Users aged 18 to 45'],
          ['40%', 'Users aged 45 to 60'],
        ],
      },
      {
        title: 'From problem to prototype.',
        list: [
          ['Problem', 'Define the problem and shape the first ideas.'],
          ['Audience', 'Find out who it is for and what they need.'],
          ['Empathy', 'Map how people feel, then sketch.'],
          ['Wireframes', 'Lay out the screens and review them.'],
          ['Visual design', 'Bring the brand to every screen.'],
          ['Testing', 'Link the screens and test them with users.'],
        ],
      },
      {
        title: 'One identity, from logo to print.',
        text: 'We drew the logo, picked the type and colors, and made the icons and illustrations.',
        rows: [
          [['healio-logo', 'Healio logo on dark blue', 648, 875.064], ['healio-magazine', 'Person reading a Healio magazine', 648, 875.064]],
          [['healio-type', 'The Archivo typeface, letter by letter', 648, 486.538], ['healio-colors', 'The Healio brand colors', 648, 486.538]],
        ],
      },
      {
        title: 'The same mark, wherever it lands.',
        text: 'Boxes, a laptop sticker and stationery all carry the same logo. Every letter sits on a shared grid.',
        rows: [
          [['healio-grid', 'Healio logo on its construction grid', 1320, 835.596]],
          [['healio-packaging', 'Healio boxes', 424, 454.639], ['healio-sticker', 'Healio sticker on a laptop', 424, 454.639], ['healio-stationery', 'Healio stationery', 424, 454.639]],
        ],
      },
      {
        title: 'Structure before color.',
        text: 'We planned every main screen in grey first, for web and for mobile.',
        rows: [[['healio-wireframes', 'Web wireframes in grey', 869.5, 652], ['healio-wireframe-phone', 'Mobile wireframe', 426.4, 652]]],
      },
      {
        title: 'Web and mobile, in light and dark.',
        text: 'Cases, doctors, reports and chat live in one dashboard. The phone keeps the same care within reach.',
        rows: [
          [['healio-tablet', 'Healio web app, half in light mode and half in dark', 1320, 1140]],
          [['healio-phone', 'Healio app on a phone', 424, 572.252], ['healio-activities', 'Lists of activities and available doctors', 424, 572.252], ['healio-desktop', 'Healio dashboard on a desktop monitor', 424, 572.252]],
          [['healio-dark', 'Healio dashboard in dark mode', 1320, 760]],
        ],
      },
      {
        title: 'One profile for all your care.',
        text: 'Doctors, medicine, tests and health reading all connect to one personal profile.',
        rows: [[['healio-profile', 'Personal profile on a laptop', 648, 410.277], ['healio-blog', 'Health articles on a folding phone', 648, 410.277]]],
      },
    ],
  },
  zentra: {
    title: 'Zentra Medtech makes devices for heart care. We designed its website and brand.',
    intro: 'Medical technology that feels human, from first research to final screens.',
    cover: ['zentra-cover', 'Zentra Medtech home page over a modern building', 1320, 836],
    more: ['innercise', 'healio'],
    facts: [
      ['Client', 'Zentra Medtech'],
      ['Role', 'Product Designer'],
      ['Platform', 'Responsive website'],
      ['Scope', 'Website, logo and brand identity'],
    ],
    sections: [
      {
        title: 'Medtech websites often fall short.',
        text: 'Healthcare buyers look for clarity and trust before they pick a vendor. The websites we studied fell short on both.',
        list: [
          ['Clarity', 'Technical products need a structure buyers can follow.'],
          ['Trust', 'It has to build along the whole journey, not on one page.'],
          ['Two audiences', 'Decision makers and technical people need answers from the same site.'],
        ],
      },
      {
        title: 'A technical catalogue, made easy to read.',
        big: true,
        stats: [
          ['3', 'Product lines, from coronary stents to balloons'],
          ['4', 'Stent systems, each with its own story'],
          ['13', 'Pages, designed for web and mobile'],
        ],
      },
      {
        title: 'Structure first, styling last.',
        list: [
          ['Research', 'How healthcare buyers choose a medtech vendor.'],
          ['Personas', 'Decision makers and technical people.'],
          ['Journeys', 'Where the site needed to earn more trust.'],
          ['Wireframes', 'Structure and flow for the main pages.'],
        ],
      },
      {
        title: 'A logo with a friendly face.',
        text: 'Two circles make the eyes and a curved line makes the smile. It feels human, not cold and clinical.',
        rows: [
          [['zentra-symbol', 'Zentra symbol: two eyes and a smile in a white square', 648, 875.064], ['zentra-device', 'Zentra Medtech logo on a medical device', 648, 875.064]],
          [['zentra-wordmark', 'Zentra Medtech logo in white', 648, 365.98], ['zentra-app-icon', 'Zentra app icon on a phone', 648, 365.98]],
        ],
      },
      {
        title: 'From the bedside to the building.',
        text: 'One simple mark works on devices, signs and buildings, and stays easy to spot.',
        rows: [
          [['zentra-headquarters', 'Zentra Medtech sign on a concrete building', 1320, 835.596]],
          [['zentra-monitor', 'Zentra Medtech logo on the side of a patient monitor', 648, 457.178], ['zentra-tower', 'Large Zentra symbol across a glass tower', 648, 457.178]],
        ],
      },
      {
        title: 'Clear pages for complex products.',
        text: 'Each product opens with a short promise, then numbered points and product images. Easy to read on any screen.',
        rows: [
          [['zentra-novus', 'NOVUS product page on a laptop', 1320, 1000]],
          [['zentra-cardiology-phone', 'NOVUS product page on a phone', 424, 572.252], ['zentra-siromount-phone', 'SIROMOUNT product page on a phone', 424, 572.252], ['zentra-stents-phone', 'Coronary Stents page on a phone', 424, 572.252]],
          [['zentra-product', 'Product details on a laptop', 1320, 980.571]],
          [['zentra-encruso', 'Product page shown over a glass building', 1320, 836]],
          [['zentra-clinicians', 'Section for clinicians', 648, 424.38], ['zentra-evermax', 'Section about the Evermax product', 648, 424.38]],
        ],
      },
      {
        title: 'One look across every page.',
        text: 'The home and inner pages share the same type, spacing and tone, so the site feels like one brand.',
        rows: [[['zentra-pages', 'Home and Cardiology pages side by side', 1320, 836]]],
      },
    ],
  },
  ubix: {
    title: 'UBIX turns data into answers, without code. We redesigned it.',
    intro: 'A platform for everyone who works with data, from small business owners to data scientists.',
    cover: ['ubix-cover', 'The new UBIX dashboard on an orange background', 1320, 836],
    more: ['innercise', 'healio'],
    facts: [
      ['Client', 'UBIX Labs'],
      ['Role', 'Senior Product Designer'],
      ['Team', '5 designers'],
      ['Scope', 'Dashboard and 3 main spaces'],
    ],
    sections: [
      {
        title: 'The old dashboard made people search.',
        text: 'We started with an audit of the old design. The platform could do a lot, but people had to work hard to find it.',
        list: [
          ['Navigation', 'The menu was crowded and hard to follow.'],
          ['Priority', 'Important things did not stand out.'],
          ['Consistency', 'Colours, fonts and icons did not match.'],
          ['Feedback', 'People could not tell if an action had worked.'],
        ],
        rows: [
          [['ubix-old-training', 'Old dashboard with TrainingSpace open', 648, 460], ['ubix-old-chat', 'Old dashboard with ChatUBIX open', 648, 460]],
        ],
      },
      {
        title: 'A calm place to start the day.',
        text: 'Every space now sits in one clear row, and the latest work is right below it. People see where to go without reading a manual.',
        rows: [
          [['ubix-dashboard', 'New dashboard with a greeting, a row of spaces and the latest resources', 1320, 836]],
        ],
      },
      {
        title: 'Three spaces,\none clear path.',
        text: 'Set up the project, train a model, then read the result. Each space does one of these jobs.',
        cards: [
          ['ubix-modelspace', 'Three steps: new project, add data, invite the team', 'ModelSpace', 'Create a project, bring in data and invite the team.'],
          ['ubix-actionspace', 'Three steps: pick the data, choose the model, train and check', 'ActionSpace', 'Pick the data, train a model and watch it work.'],
          ['ubix-solutionspace', 'Bar chart of stock this week', 'SolutionSpace', 'Read the results and try what could happen next.'],
        ],
      },
      {
        title: 'Every project in one place.',
        text: 'ModelSpace is the home of each project. Teams create workspaces, decide who can see them and keep the data in order.',
        rows: [
          [['ubix-workspaces', 'Recent workspaces shown as cards', 1320, 836]],
          [['ubix-new-workspace', 'Form for adding a new workspace', 648, 460], ['ubix-workspace-list', 'Recent workspaces shown as a list', 648, 460]],
        ],
      },
      {
        title: 'Train a model in four steps.',
        list: [
          ['Select data', 'Pick the data set you want to learn from.'],
          ['Choose features', 'Decide what the model should look at.'],
          ['Train', 'Start it and follow the progress live.'],
          ['Check the result', 'See it as charts, not as code.'],
        ],
        rows: [
          [['ubix-classification', 'Training a classification model, with a list of models to choose from', 1320, 836]],
          [['ubix-regression', 'Results of a regression model', 648, 460], ['ubix-anomaly', 'Settings for anomaly detection', 648, 460]],
          [['ubix-text-categories', 'Text sorted into categories', 648, 460], ['ubix-time-series', 'Time series shown as three line charts', 648, 460]],
        ],
      },
      {
        title: 'Every chart drawn\nfrom scratch.',
        text: 'We designed a full set of charts for the platform. Orange points to the answer, and grey stays in the background.',
        rows: [
          [['ubix-charts', 'Five chart designs, from line and bar charts to a cluster plot', 1320, 836]],
        ],
      },
      {
        title: 'Answers, without the setup.',
        text: 'SolutionSpace shows the finished result to everyone else. They can explore the charts, predict what comes next and train the model again.',
        rows: [
          [['ubix-results', 'Finished result with a forecast, a cluster plot and a histogram', 1320, 836]],
          [['ubix-solutions', 'Solutions shown as cards', 648, 460], ['ubix-prediction', 'Prediction page with yearly, monthly and weekly inputs', 648, 460]],
        ],
      },
      {
        title: 'Build a dashboard\nby dragging.',
        text: 'In the App Builder, admins choose a layout and drop in charts. No developer is needed.',
        rows: [
          [['ubix-app-builder', 'App Builder with a list of widgets beside a dashboard of charts', 1320, 836]],
          [['ubix-empty-layout', 'Empty layout, ready for widgets', 648, 460], ['ubix-connect-data', 'Window for connecting a chart to its data', 648, 460]],
        ],
      },
      {
        title: 'A model that learns\nas it goes.',
        text: 'This action learns from live feedback, by trying and correcting itself. We turned a hard idea into a simple flow people can follow.',
        rows: [
          [['ubix-learning', 'Learning loop linking agent, action, environment and state', 1320, 836]],
        ],
      },
      {
        title: 'Three more products grew from it.',
        big: true,
        columns: [
          ['IMU.AI', 'Find courses and learn in one place. Made for universities.'],
          ['OASIS.AI', 'Patients, doctors and health centers in one care journey.'],
          ['Pandora.AI', 'Tax help for people and businesses, and for tax lawyers.'],
        ],
      },
    ],
  },
}

// "More case studies" at the end of each page: the first two that aren't the one being read.
// A case study can name its own two with "more".
export const moreCards = [
  { id: 'innercise', title: 'Innercise App', text: 'Mobile experience for a brain training app.', image: '/assets/cases/innercise-cover.webp' },
  { id: 'ipdc', title: 'IPDC Finance', text: 'Savings and loans in one web portal.', image: '/assets/cases/ipdc-cover.webp' },
  { id: 'healio', title: 'Healio Healthcare Platform', text: 'Brand and UI for 24/7 care.', image: '/assets/work/healio-1.jpg', logo: '/assets/work/healio-wordmark.svg' },
]
