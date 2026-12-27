// All website text lives in this file. Edit here; no component changes needed.

export const profile = {
  name: 'Aditya Dahake',
  role: 'Full-Stack Developer',
  email: 'adityadahake52@gmail.com',
  location: 'India',
  github: 'https://github.com/adityadahake25',
  linkedin: 'https://www.linkedin.com/in/aditya-dahake-12186b310/',
  resume: '/Aditya-Dahake-Resume.pdf',
  photo: '/aditya.webp',
  intro:
    'I build fast, secure and user-friendly web applications with Next.js, React, Node.js, MongoDB and PostgreSQL, and I put LLMs to work inside real products.',
};

// Add LeetCode, GeeksforGeeks, HackerRank or CodeChef here, e.g.
// { label: 'LeetCode', url: 'https://leetcode.com/u/your-handle/' }
export const codingProfiles = [
  { label: 'GitHub', url: profile.github },
  { label: 'LinkedIn', url: profile.linkedin },
];

export const about = [
  'I’m a final-year B.Tech student in Electronics & Telecommunication at AISSMS Institute of Information Technology, focused on software engineering and full-stack development.',
  'Through internships I have shipped production web work, including leading a React to Next.js migration with SEO and performance gains.',
  'I build secure REST APIs with JWT authentication and role-based access, integrate Gemini and Groq into products, and rely on strong DSA and OOP fundamentals.',
];

export const mindset = [
  'Build with purpose',
  'Learn continuously',
  'Solve problems',
  'Think about scalability',
  'Focus on user experience',
  'Write maintainable code',
];

export const journey = [
  { year: '2021', text: 'Completed Class X at Harikisan Maloo English School, Amravati.' },
  { year: '2023', text: 'Completed Class XII and started B.Tech in Electronics & Telecommunication Engineering.' },
  { year: '2024', text: 'Built stronger programming and web development fundamentals.' },
  { year: '2025', text: 'Expanded into full-stack development and interned at Cognifyz Technologies.' },
  { year: '2026', text: 'Interned at AqloRise TechLabs and built AI-powered full-stack products.' },
];

export const skills = [
  { title: 'Languages', items: ['Java', 'JavaScript', 'TypeScript', 'Python'] },
  { title: 'Frontend', items: ['React.js', 'Next.js (App Router, SSR, ISR)', 'Tailwind CSS', 'Material UI', 'Bootstrap', 'HTML', 'CSS'] },
  { title: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs', 'MVC', 'JWT Authentication', 'Role-Based Access Control'] },
  { title: 'Databases', items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Supabase'] },
  { title: 'AI and APIs', items: ['Gemini', 'Groq', 'LLM Integration', 'Mapbox API'] },
  { title: 'Core and tools', items: ['Data Structures & Algorithms', 'OOP', 'SEO & Web Performance', 'Git', 'GitHub', 'VS Code', 'npm', 'Postman', 'Hoppscotch'] },
];

export const projects = [
  {
    slug: 'findue',
    name: 'FinDue',
    kind: 'AI financial due diligence platform',
    tags: ['AI', 'Full-stack'],
    summary: 'Extracts financial data from uploaded files and turns it into ratios, dashboards and AI-written insights.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Gemini API', 'Tailwind CSS'],
    features: [
      'Secure authentication, company management and financial data tracking',
      'Gemini API extraction of financial data from PDF and spreadsheet uploads',
      'Financial ratio analysis and interactive dashboards',
      'An AI Analyst that produces insights, risk indicators and executive summaries',
    ],
    code: '',
    demo: '',
  },
  {
    slug: 'medichoice',
    name: 'MediChoice',
    kind: 'AI healthcare decision support',
    tags: ['AI', 'Full-stack'],
    summary: 'Compare hospitals by specialty, ratings and location, with an assistant that recommends hospitals and doctors.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'JWT', 'Groq LLM'],
    features: [
      'Hospital search, filters and side-by-side comparison',
      'Secure REST APIs for hospital, doctor and user data',
      'JWT authentication and role-based access control',
      'A Groq-powered assistant that answers queries from platform data',
    ],
    code: 'https://github.com/adityadahake25/MediChoice',
    demo: '',
  },
  {
    slug: 'wanderstay',
    name: 'WanderStay',
    kind: 'Travel and accommodation listings',
    tags: ['Full-stack'],
    summary: 'An Airbnb-inspired listing platform with interactive maps for every property.',
    stack: ['Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'HTML', 'CSS', 'Mapbox API'],
    features: [
      'MVC architecture with secure CRUD operations',
      'Server-side validation and error handling',
      'Mapbox maps on each property listing',
      'Responsive interfaces in vanilla JavaScript, HTML and CSS',
    ],
    code: 'https://github.com/adityadahake25/WanderStay',
    demo: '',
  },
];

export const moreProjects = [
  { name: 'CartIQ', text: 'E-commerce app with categories, cart and product management.', url: 'https://github.com/adityadahake25/CartIQ' },
  { name: 'AI Chatbot Web', text: 'Chatbot interface connected to external APIs.', url: 'https://github.com/adityadahake25/AI-chatbot-web' },
  { name: 'React Weather App', text: 'Weather app built with React.', url: 'https://github.com/adityadahake25/react-weather-app' },
  { name: 'Spotify UI Clone', text: 'Frontend practice build in HTML, CSS and JavaScript.', url: 'https://github.com/adityadahake25/spotify-ui-clone' },
];

export const experience = [
  {
    period: 'May 2026 – July 2026',
    company: 'AqloRise TechLabs Pvt. Ltd.',
    role: 'Web Development Intern',
    points: [
      'Led the migration of a production React.js application to Next.js, improving scalability and maintainability.',
      'Improved organic search visibility with metadata, server-side rendering and sitemap structure.',
      'Applied the App Router, image optimization and ISR to speed up page loads.',
    ],
  },
  {
    period: 'June 2025 – July 2025',
    company: 'Cognifyz Technologies',
    role: 'Web Developer Intern',
    points: [
      'Built responsive, cross-browser interfaces with HTML, CSS and JavaScript.',
      'Created a library of reusable UI components using semantic HTML.',
      'Fixed cross-browser and device compatibility issues, improving UI reliability.',
    ],
  },
];

export const education = [
  { period: '2023 – 2027', school: 'AISSMS Institute of Information Technology', course: 'B.Tech, Electronics & Telecommunication', score: 'CGPA 8.03' },
  { period: '2023', school: 'Vidya Bharti Mahavidyalaya, Amravati', course: 'Higher Secondary, Class XII' },
  { period: '2021', school: 'Harikisan Maloo English School, Amravati', course: 'Secondary, Class X' },
];

// Add your rank, project title or year to these when you have them.
export const achievements = [
  { type: 'Certification', title: 'Delta: Full Stack Web Development', by: 'Apna College' },
  { type: 'Certification', title: 'Alpha: Data Structures & Algorithms with Java', by: 'Apna College' },
  { type: 'Competition', title: 'Techathon', by: 'Participant' },
  { type: 'Competition', title: 'National-level project competitions', by: 'Participant' },
];

export const stats = [
  { value: '8.03', label: 'CGPA' },
  { value: '2', label: 'Internships' },
  { value: '3', label: 'Featured full-stack builds' },
  { value: '2', label: 'Certifications' },
];

export const exploring = ['Advanced Java', 'Docker', 'AWS', 'Cloud technologies', 'Scalable architecture', 'AI-powered applications'];

export const nav = [
  ['about', 'About'],
  ['skills', 'Skills'],
  ['work', 'Work'],
  ['experience', 'Experience'],
  ['education', 'Education'],
  ['contact', 'Contact'],
];
