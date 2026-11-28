export const portfolioData = {
  person: {
    name: 'Hamenath B.',
    role: 'MERN Stack Developer',
    email: 'hamenathmurali@gmail.com',
    resumeUrl: '/Hamenath-Resume.pdf',
    resumeFileName: 'Hamenath-Resume.pdf',
  },
  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],
  about: {
    eyebrow: '01 / ABOUT',
    headlineLines: [
      'Building products',
      'with simple design',
      'and reliable',
      'engineering.',
    ],
    lead: 'I specialize in building scalable web applications using MongoDB, Express, React, Node.js, and Next.js, with AI integrations where they add real value.',
    body: 'I enjoy transforming ideas into production-ready digital products with clean architecture, smooth user experiences, and maintainable code.',
    stats: [
      { value: 2, suffix: '+', label: 'Years experience' },
      { value: 10, suffix: '+', label: 'Projects built' },
      { value: 5, suffix: '+', label: 'Technologies' },
      { value: 3, suffix: '', label: 'Companies worked' },
      { value: 1, suffix: '', label: 'National award' },
    ],
  },
  experience: {
    eyebrow: '02 / EXPERIENCE',
    title: 'Where I have worked',
    items: [
      {
        period: 'Nov 2024 – Present',
        role: 'Full Stack Developer',
        org: 'VEXA TECH',
        description:
          'Building modern SaaS architectures with Next.js, React, Node.js, and PostgreSQL. Improved frontend performance by 35% through code splitting and asset optimization.',
        current: true,
      },
      {
        period: 'Feb 2024 – Present',
        role: 'Founder & Lead Developer',
        org: 'Studio GENZ',
        description:
          'Delivering custom client websites, full-stack MERN apps, and AI automations using React, Express, MongoDB, Firebase, and OpenAI/Gemini APIs.',
        current: false,
      },
      {
        period: 'Jul 2024 – Oct 2024',
        role: 'Full Stack Developer Intern',
        org: 'Lunewise Technologies',
        description:
          'Built RESTful APIs with Node.js, Express, and MongoDB, implemented automated API tests, and assisted with Dockerized microservices.',
        current: false,
      },
    ],
  },
  skills: {
    eyebrow: '03 / SKILLS',
    title: 'Core Stack & Tools',
    columns: [
      {
        title: 'Frontend',
        items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'GSAP & Framer Motion'],
      },
      {
        title: 'Backend',
        items: ['Node.js', 'Express.js', 'REST APIs', 'JWT & Auth', 'Serverless'],
      },
      {
        title: 'Database',
        items: ['MongoDB', 'Mongoose', 'PostgreSQL', 'Firebase Firestore', 'Data Modeling'],
      },
      {
        title: 'Tools',
        items: ['Git & GitHub', 'Vercel', 'Docker', 'OpenAI & Gemini APIs', 'Figma'],
      },
    ],
  },
  projects: {
    eyebrow: '04 / PROJECTS',
    title: 'Selected Work',
    items: [
      {
        title: 'Lanzy',
        stack: 'Next.js · Firebase · AI',
        description:
          'A discovery marketplace connecting creative professionals and businesses through curated portfolios and AI-assisted matchmaking.',
        chips: ['Next.js', 'Firebase', 'Tailwind CSS', 'OpenAI API'],
        liveUrl: 'https://lanzy.online',
        githubUrl: 'https://github.com/Hamenath/Lanzy-production-1',
      },
      {
        title: 'ISER',
        stack: 'Next.js · Node.js · MongoDB',
        description:
          'An academic research platform streamlining paper submissions, peer reviews, and institutional manuscript tracking.',
        chips: ['Next.js', 'Node.js', 'MongoDB', 'Tailwind CSS'],
        liveUrl: 'https://github.com/hamenath',
        githubUrl: 'https://github.com/hamenath',
      },
      {
        title: 'SkillMate AI',
        stack: 'Express · React · Firebase · AI',
        description:
          'An intelligent career assistant that analyzes technical skill gaps and generates tailored, milestone-based learning paths.',
        chips: ['React', 'Express.js', 'Firebase', 'OpenAI API'],
        liveUrl: 'https://github.com/hamenath',
        githubUrl: 'https://github.com/hamenath',
      },
      {
        title: 'Studio GENZ',
        stack: 'Next.js · Node.js',
        description:
          'Digital creative studio website showcasing modern portfolios, smooth animations, and high-performance web architecture.',
        chips: ['Next.js', 'Node.js', 'Tailwind CSS', 'Framer Motion'],
        liveUrl: 'https://studiogenz.onrender.com/',
        githubUrl: 'https://github.com/hamenath',
      },
      {
        title: 'Film Finder',
        stack: 'Next.js · REST API',
        description:
          'A curated movie discovery hub with trending collections, real-time search, and detailed film metadata powered by TMDB.',
        chips: ['Next.js', 'TMDB API', 'Tailwind CSS'],
        liveUrl: 'https://flim-finder.vercel.app/',
        githubUrl: 'https://github.com/hamenath',
      },
      {
        title: 'Weatherify',
        stack: 'React · REST API',
        description:
          'Minimal weather web application with real-time conditions, location detection, and 5-day forecasts.',
        chips: ['React', 'OpenWeather API', 'Tailwind CSS'],
        liveUrl: 'https://weatherify-roan.vercel.app/',
        githubUrl: 'https://github.com/hamenath',
      },
    ],
  },
  contact: {
    eyebrow: '05 / CONTACT',
    title: "Let's build something together.",
    subtitle:
      'Open to full-time MERN Stack roles, freelance projects, and product collaborations.',
    socials: [
      { label: 'GitHub', url: 'https://github.com/Hamenath' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/hamenathbdesigner' },
      { label: 'X (Twitter)', url: 'https://x.com/HamenathOffi' },
      { label: 'Instagram', url: 'https://www.instagram.com/editor_ak._?igsh=MXI0MmlhajI1YWRvNg==' },
    ],
  },
};
