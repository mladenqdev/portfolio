export const site = {
  name: 'Mladen Savić',
  role: 'Frontend developer',
  description:
    'Mladen Savić is a frontend developer working in React and TypeScript. Selected work, experience and contact.',
  email: 'mladjosq@gmail.com',
  github: 'https://github.com/mladenqdev',
  linkedin: 'https://www.linkedin.com/in/savicmladen/',
  cv: '/assets/cv/MladenSavicCV.pdf',
};

export function sourceRequest(title: string) {
  return `mailto:${site.email}?subject=${encodeURIComponent(`Source access: ${title}`)}`;
}

export const experience = [
  {
    years: '11/2025 to now',
    place: 'Novi Sad',
    current: true,
    company: 'CAKE.com',
    role: 'Frontend React developer',
    key: 'Plaky, a visual project and task management platform for teams of all sizes.',
    points: [
      "Leading frontend development of Plaky's task organization and project tracking features",
      'Integrating Plaky with Pumble and Clockify, including real-time notifications and activity sync across the three products',
      'Building complex views such as dynamic Gantt charts and interactive charts',
      "Brought local LLMs into the team's daily workflow, so code and metadata stay on local infrastructure",
      'Mentoring junior developers through code reviews and React architecture guidance',
    ],
    stack: ['React', 'TypeScript', 'Redux', 'Sass'],
  },
  {
    years: '09/2022 to 11/2025',
    place: 'Belgrade',
    company: 'Wongdoody',
    role: 'Frontend React developer',
    key: 'A B2B shoppable where-to-buy solution used by global brands such as 3M, Procter & Gamble, Intel, Lego, Pierre Fabre and Samsung.',
    points: [
      'Built and maintained several React applications at 99.9% uptime across high-traffic global deployments',
      'Introduced React Query for data fetching, which cut API calls by about 30%',
      'Built themeable component libraries with Styled Components and MUI, used across dozens of client sites',
      'Daily code reviews, plus mentoring and onboarding of junior developers',
      'Worked with product and UX teams to refine user flows',
    ],
    stack: ['React', 'Angular', 'MUI', 'Styled-Components', 'Redux', 'React Query', 'Cypress', 'AWS', 'GitHub Actions'],
  },
  {
    years: '03/2022 to 09/2022',
    place: 'Belgrade',
    company: 'Thinking Engineers',
    role: 'Frontend React developer',
    key: 'The Social Thinking eCommerce platform, which supports people of different ages and abilities through its own educational strategies.',
    points: [
      'Turned designs and wireframes into production code',
      "Connected Gatsby's GraphQL data layer to Sitecore CMS to source content at build time, improving load times and SEO",
      'State management with Redux and Context API',
      'Ran stakeholder demos and feedback sessions',
    ],
    stack: ['React', 'Gatsby.js', 'GraphQL', 'REST', 'Sass', 'Redux', 'Context API'],
  },
  {
    years: '04/2021 to 03/2022',
    place: 'Novi Sad',
    company: 'Vega IT',
    role: 'Frontend developer',
    key: 'Co-developed an in-house inventory app with QR code scanning, which cut equipment check-in and check-out time by more than half.',
    points: [
      'Pixel-perfect pages and components for several web platforms',
      'Regular internal knowledge-sharing sessions',
    ],
    stack: ['React', 'jQuery', 'Handlebars.js', 'Sass', 'CSS'],
  },
];

export const earlier = {
  years: '2016 to 2020',
  company: 'Free Stuff Finder',
  role: 'Before code',
  key: 'Social media and content manager. Led a content team of writers, designers and videographers.',
};

export const credits = [
  { role: 'Written in', names: ['TypeScript', 'JavaScript', 'HTML', 'CSS', 'Sass'] },
  { role: 'Built with', names: ['React', 'Next.js', 'Angular', 'Redux', 'React Query', 'Astro'] },
  { role: 'Styled with', names: ['Styled-Components', 'Material UI', 'Tailwind CSS'] },
  { role: 'Tested with', names: ['Jest', 'React Testing Library', 'Cypress', 'Vitest', 'Playwright'] },
  { role: 'Shipped with', names: ['Git', 'GitHub Actions', 'AWS', 'Vercel', 'Cloudflare Workers', 'Firebase'] },
  { role: 'Assisted by', names: ['AI coding tools', 'local LLMs'] },
];

export const education = [
  { title: 'Professor of English Language and Literature', place: 'University of East Sarajevo' },
];

export const courses = [
  {
    title: 'Certificate Course in Frontend Web Development',
    place: 'FTN Informatika, 2020',
    href: '/assets/certificates/front-end-development.jpeg',
  },
  {
    title: 'Certificate Course in Fundamentals of Programming',
    place: 'FTN Informatika, 2019 to 2020',
    href: '/assets/certificates/fundamentals-of-programming.jpeg',
  },
];

type Sideline = {
  title: string;
  line: string;
  stack: string;
  sealed?: boolean;
  links: { label: string; href: string }[];
};

export const sidelines: Sideline[] = [
  {
    title: 'Chess Buddy',
    line: 'Find chess players near you on a map, read their profiles and chat in real time.',
    stack: 'React 19 · TypeScript · Firebase · Leaflet · Vitest',
    links: [
      { label: 'Live site', href: 'https://chess-buddyz.web.app/' },
      { label: 'GitHub', href: 'https://github.com/mladenqdev/chess-buddy' },
    ],
  },
  {
    title: 'Halfsies',
    line: 'Expense splitting for two, with receipt scanning in the browser and push notifications.',
    stack: 'React 18 · TypeScript · Supabase · Tesseract.js',
    sealed: true,
    links: [{ label: 'Live site', href: 'https://le-halfsies.vercel.app/' }],
  },
  {
    title: 'YT Trackback',
    line: 'A Chrome extension that recovers the titles of deleted videos in YouTube playlists from local snapshots and the Wayback Machine.',
    stack: 'Vanilla JS · Manifest V3',
    links: [{ label: 'GitHub', href: 'https://github.com/mladenqdev/yt-trackback' }],
  },
  {
    title: 'Serbia Rentals',
    line: 'Rental listings across Serbia with map search, favourites and listing management for owners.',
    stack: 'Next.js · MongoDB · Mapbox',
    links: [
      { label: 'Live site', href: 'https://serbia-rentals.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/mladenqdev/serbia-rentals' },
    ],
  },
];
