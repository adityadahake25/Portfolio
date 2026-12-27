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
    images: [
      { src: '/projects/findue-1.webp', caption: 'Landing page' },
      { src: '/projects/findue-2.webp', caption: 'Workspace overview' },
      { src: '/projects/findue-3.webp', caption: 'Company workspace' },
    ],
    name: 'FinDue',
    kind: 'AI financial due diligence platform',
    tags: ['AI', 'Full-stack'],
    summary: 'Extracts financial data from uploaded files and turns it into ratios, dashboards and AI-written insights.',
    overview: [
      'FinDue helps users review a company’s finances in one place: add the company, upload its documents, extract the figures, then study ratios, charts and risks.',
      'It is built with the Next.js App Router and TypeScript. Supabase handles sign-in, data and document storage, and the Gemini API reads the files and writes the analysis.',
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Gemini API', 'Tailwind CSS', 'React', 'Recharts', 'Zod', 'shadcn/ui'],
    features: [
      'Sign up, login and password recovery',
      'Company management with financial records',
      'PDF, CSV and Excel uploads, with Gemini extracting the figures',
      'Current ratio, debt-to-equity, net profit margin, return on assets and asset turnover',
      'Charts of financial metrics and trends',
      'Risk assessment with findings and recommendations',
      'An AI Analyst that writes insights and executive summaries',
      'Light and dark themes',
    ],
    flow: ['Add a company', 'Upload PDF or spreadsheet files', 'Gemini extracts the financial figures', 'Records are saved in Supabase', 'Ratios and charts are generated', 'Risk assessment and AI summary'],
    code: 'https://github.com/adityadahake25/FinDue',
    demo: '',
  },
  {
    slug: 'medichoice',
    images: [
      { src: '/projects/medichoice-1.webp', caption: 'Home page' },
      { src: '/projects/medichoice-2.webp', caption: 'Hospital search and filters' },
      { src: '/projects/medichoice-3.webp', caption: 'Side-by-side hospital comparison' },
    ],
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
    images: [
      { src: '/projects/wanderstay-1.webp', caption: 'Listings by category' },
      { src: '/projects/wanderstay-2.webp', caption: 'Property page with map' },
      { src: '/projects/wanderstay-3.webp', caption: 'Create a new listing' },
    ],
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
  {
    slug: 'aquamonitor',
    images: [
      { src: '/projects/aquamonitor-1.webp', caption: 'Live water quality dashboard' },
      { src: '/projects/aquamonitor-2.webp', caption: 'Hardware setup' },
      { src: '/projects/aquamonitor-3.webp', caption: 'Farmer support schemes' },
    ],
    name: 'AquaMonitor',
    kind: 'IoT aquaculture water quality monitoring',
    tags: ['Full-stack', 'Hardware'],
    type: 'Academic / research project',
    summary: 'ESP8266 sensors send pH, temperature and turbidity readings to a live React dashboard with alerts and a Water Quality Index.',
    overview: [
      'AquaMonitor is an IoT-enabled monitoring and decision support system for fish farming. Water conditions affect aquatic life and growth, and manual testing makes continuous tracking difficult.',
      'An ESP8266 collects sensor readings and sends them over Wi-Fi to Firebase Realtime Database. A React dashboard listens to the database and updates as new readings arrive.',
    ],
    stack: ['ESP8266 (NodeMCU)', 'DS18B20', 'pH sensor', 'SEN0189', 'React.js', 'Firebase Realtime Database', 'Chart.js', 'Recharts', 'jsPDF', 'Vite'],
    features: [
      'Live pH, temperature (DS18B20) and turbidity (SEN0189) readings',
      'Charts of the latest 50 readings',
      'Water Quality Index gauge',
      'Alerts for high temperature, high turbidity and low pH',
      'Analytics view with a downloadable PDF report, currently using sample data',
      'Range checks that reject invalid sensor values',
      'Farmer support page with information on fisheries schemes',
    ],
    flow: ['pH, temperature and turbidity sensors', 'ESP8266 data collection', 'Wi-Fi transmission', 'Firebase Realtime Database', 'React dashboard: readings, charts, alerts, WQI'],
    formula: { text: 'WQI = 0.3T + 0.3P + 0.4U', note: 'T, P and U are temperature, pH and turbidity scores from 0 to 100.' },
    contribution: [
      'Contributed to developing the IoT water quality monitoring system',
      'Integrated pH, temperature and turbidity sensors with the ESP8266',
      'Implemented sensor data transmission over Wi-Fi',
      'Worked on Firebase Realtime Database storage and retrieval',
      'Developed the web monitoring interface and data visualizations',
      'Worked on the Water Quality Index calculation',
      'Contributed to system integration, testing and validation',
    ],
    outcomes: [
      'An integrated IoT and web monitoring workflow',
      'Central access to water quality readings',
      'Less repeated manual data recording',
      'Easier observation of changes in pH, temperature and turbidity',
    ],
    code: 'https://github.com/adityadahake25/AquaMonitor',
    demo: '',
  },
  {
    slug: 'cartiq',
    images: [
      { src: '/projects/cartiq-1.webp', caption: 'Home page' },
      { src: '/projects/cartiq-2.webp', caption: 'Category page with filters' },
      { src: '/projects/cartiq-3.webp', caption: 'Product grid' },
    ],
    name: 'CartIQ',
    kind: 'E-commerce product discovery',
    tags: ['Full-stack'],
    summary: 'Browse 203 products across 10 categories, with detail pages served by a REST API and MongoDB.',
    stack: ['React.js', 'React Router', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose'],
    features: [
      'Product catalogue with images, brands, pricing, ratings and discounts',
      'Category browsing across 10 categories',
      'Product pages with stock, delivery and return information',
      'REST APIs for all products, categories and single products',
      'Responsive layout built from reusable React components',
    ],
    code: 'https://github.com/adityadahake25/CartIQ',
    demo: '',
  },
  {
    slug: 'ultrasonic-distance-meter',
    name: 'Ultrasonic Distance Meter',
    kind: 'Embedded systems hardware project',
    tags: ['Hardware'],
    summary: 'Real-time distance measurement with an Arduino and an ultrasonic sensor.',
    stack: ['Arduino', 'Ultrasonic sensor'],
    features: ['Measures distance with an ultrasonic sensor', 'Arduino processes the readings in real time'],
    code: '',
    demo: '',
  },
  {
    slug: 'weather-app',
    name: 'React Weather App',
    kind: 'Live weather by city',
    tags: ['Frontend'],
    summary: 'Search any city to see its current weather, with clear handling of invalid names and API failures.',
    stack: ['React.js', 'Material UI', 'JavaScript', 'CSS', 'Vite', 'Weather API'],
    features: [
      'Location-based weather search',
      'Temperature, minimum, maximum, feels-like and humidity',
      'Weather condition and description',
      'Error handling for invalid cities, API and network failures',
    ],
    code: 'https://github.com/adityadahake25/react-weather-app',
    demo: '',
  },
  {
    slug: 'ai-chatbot',
    name: 'AI Chatbot Web',
    kind: 'Chat interface for an AI API',
    tags: ['AI', 'Frontend'],
    summary: 'A browser chatbot that sends messages to an external AI API and shows replies as they arrive.',
    stack: ['HTML', 'CSS', 'JavaScript', 'External AI API'],
    features: [
      'Interactive chat interface with real-time message handling',
      'AI-generated responses through an external API',
      'Asynchronous requests with fetch and dynamic DOM updates',
      'Responsive layout',
    ],
    code: 'https://github.com/adityadahake25/AI-chatbot-web',
    demo: '',
  },
  {
    slug: 'spotify-ui-clone',
    images: [
      { src: '/projects/spotify-ui-clone-1.webp', caption: 'Home screen and player' },
      { src: '/projects/spotify-ui-clone-2.webp', caption: 'Featured charts' },
    ],
    name: 'Spotify UI Clone',
    kind: 'Frontend practice build',
    tags: ['Frontend'],
    summary: 'A responsive music player interface built to practise layout and styling.',
    stack: ['HTML', 'CSS'],
    features: ['Playlist and player layout', 'Responsive design for different screen sizes', 'Frontend only, with no backend or Spotify API'],
    code: 'https://github.com/adityadahake25/spotify-ui-clone',
    demo: '',
  },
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
  { value: String(projects.length), label: 'Projects' },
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
