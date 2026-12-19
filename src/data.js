// ============================================================
// Content data — single source of truth for the portfolio
// ============================================================

export const GITHUB_PROFILE = 'https://github.com/kbensallah-web'

export const CONTACT = {
  location: "M'Sila, Algeria",
  email: 'k_bensallah@estin.dz',
  phone: '0541870834',
  github: GITHUB_PROFILE,
  githubHandle: 'kbensallah-web',
  linkedin: 'https://www.linkedin.com/in/khadidja-bensallah',
}

// Spoken languages — shown in About as meters.
export const LANGUAGES = [
  { name: 'Arabic', level: 'Native', value: 100 },
  { name: 'English', level: 'Professional', value: 85 },
  { name: 'French', level: 'Above Average', value: 70 },
]

// Quick stats — shown in About.
export const STATS = [
  { value: '6+', label: 'Projects Shipped' },
  { value: '3rd Yr', label: 'Done @ ESTIN' },
  { value: '∞', label: 'Lines of Code' },
]

// Education / timeline — shown in About card.
export const EDUCATION = [
  {
    school: 'ESTIN, Béjaïa',
    track: 'Higher Cycle — Software & AI',
    period: '2025 – Present',
    current: true,
  },
  {
    school: 'ESTIN, Béjaïa',
    track: 'Preparatory Cycle (completed)',
    period: '2023 – 2025',
    current: false,
  },
  {
    school: 'Secondary Education',
    track: 'Baccalauréat — Mathematics',
    period: '2023',
    current: false,
  },
]

// Soft / engineering strengths — shown in About card.
export const COMPETENCIES = [
  'Problem Solving & Algorithms',
  'AI / ML Engineering',
  'Full-Stack Ownership',
  'Fast Adaptation',
  'Team Leadership',
  'Clear Communication',
]

// Skill groups — each category has its own accent, proficiency bars, and chips.
export const SKILL_GROUPS = [
  {
    icon: 'BrainCircuit',
    title: 'AI & Machine Learning',
    accent: 'cyan',
    bars: [
      { name: 'Python', level: 'Expert', value: 95 },
      { name: 'Scikit-learn', level: 'Advanced', value: 85 },
      { name: 'LightGBM', level: 'Proficient', value: 72 },
    ],
    chips: ['NumPy', 'Pandas', 'Agentic AI', 'MCP', 'Claude API'],
  },
  {
    icon: 'Layers',
    title: 'Deep Learning',
    accent: 'teal',
    bars: [
      { name: 'TensorFlow / Keras', level: 'Advanced', value: 84 },
      { name: 'Computer Vision', level: 'Advanced', value: 80 },
      { name: 'CNNs', level: 'Proficient', value: 75 },
    ],
    chips: ['Transfer Learning', 'Image Classification', 'OCR', 'OpenCV', 'PyTorch'],
  },
  {
    icon: 'LayoutDashboard',
    title: 'Frontend',
    accent: 'green',
    bars: [
      { name: 'React', level: 'Advanced', value: 88 },
      { name: 'Tailwind CSS', level: 'Advanced', value: 84 },
      { name: 'JavaScript', level: 'Proficient', value: 78 },
    ],
    chips: ['Vite', 'HTML / CSS', 'Responsive Design'],
  },
  {
    icon: 'Server',
    title: 'Backend',
    accent: 'blue',
    bars: [
      { name: 'FastAPI', level: 'Advanced', value: 86 },
      { name: 'Node.js', level: 'Advanced', value: 82 },
      { name: 'Express', level: 'Proficient', value: 74 },
    ],
    chips: ['Django', 'REST API', 'WebSockets'],
  },
  {
    icon: 'Database',
    title: 'Databases',
    accent: 'violet',
    bars: [
      { name: 'PostgreSQL', level: 'Advanced', value: 84 },
      { name: 'SQL', level: 'Advanced', value: 82 },
      { name: 'Neon', level: 'Proficient', value: 70 },
    ],
    chips: ['Supabase', 'SQLite', 'Schema Design'],
  },
  {
    icon: 'Wrench',
    title: 'DevOps & Tools',
    accent: 'orange',
    bars: [
      { name: 'Git / GitHub', level: 'Expert', value: 92 },
      { name: 'Docker', level: 'Advanced', value: 80 },
      { name: 'Linux', level: 'Proficient', value: 76 },
    ],
    chips: ['Vercel', 'Render', 'Netlify', 'Postman'],
  },
  {
    icon: 'Cpu',
    title: 'CS Foundations',
    accent: 'pink',
    bars: [
      { name: 'Algorithms & DS', level: 'Advanced', value: 85 },
      { name: 'OOP', level: 'Advanced', value: 83 },
      { name: 'System Design', level: 'Proficient', value: 72 },
    ],
    chips: ['REST Design', 'Auth / JWT', 'Agentic Patterns'],
  },
]

// Certifications — recreated Kaggle-style certificate cards.
export const CERTIFICATIONS = [
  {
    title: 'Intro to Machine Learning',
    issuer: 'Kaggle',
    date: 'Jun 2, 2026',
    skills: ['Decision Trees', 'Random Forests', 'Model Validation', 'Overfitting'],
  },
  {
    title: 'Intermediate Machine Learning',
    issuer: 'Kaggle',
    date: 'Jun 22, 2026',
    skills: ['Missing Values', 'Categorical Data', 'Pipelines', 'XGBoost', 'Data Leakage'],
  },
]

// Project filter categories.
export const PROJECT_FILTERS = ['All', 'AI', 'Full-Stack', 'Backend']

// Projects — ordered as requested.
export const PROJECTS = [
  {
    name: 'Blume',
    mono: 'BL',
    image: '/projects/blume.jpg',
    category: 'AI',
    tagline: 'AI Skincare Match Scanner',
    highlights: [
      'Scan any skincare product to see how well it matches your skin',
      'Personalized compatibility scoring from your skin profile',
      'Clean, mobile-first onboarding and account experience',
    ],
    stack: ['React', 'AI', 'REST API', 'Vercel'],
    live: 'https://blume-skincare.vercel.app',
    code: `${GITHUB_PROFILE}/blume`,
    featured: true,
  },
  {
    name: "Diwan Al San'ah",
    sub: 'ديوان الصنعة',
    mono: 'ﺩ',
    image: '/projects/diwan.jpg',
    category: 'Full-Stack',
    tagline: 'Cultural Heritage Marketplace',
    highlights: [
      'Three-role platform for researchers, artisans, and customers',
      'Original brand identity built on Amazigh / Tifinagh motifs',
      'Containerized full-stack deploy on Neon Postgres',
    ],
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Neon', 'Docker'],
    live: 'https://diwan-al-san-ah-legacy.vercel.app',
    code: `${GITHUB_PROFILE}/diwan-al-san-ah-legacy`,
    featured: false,
  },
  {
    name: 'DZ TourGuide',
    mono: 'DZ',
    image: '/projects/dztourguide.jpg',
    category: 'Full-Stack',
    tagline: 'Algerian Tourism Discovery App',
    highlights: [
      'Connects certified guides with travelers across Algeria',
      'Region & day-based search with a full booking flow',
      'Real-time weather and push notifications',
    ],
    stack: ['Django', 'Python', 'REST API', 'Weather API', 'Netlify'],
    live: 'https://frontend-three-blue-94.vercel.app',
    code: `${GITHUB_PROFILE}/DZ-TourGuide`,
    featured: false,
  },
  {
    name: 'InnerSky',
    mono: 'IS',
    image: '/projects/innersky.jpg',
    category: 'AI',
    tagline: 'AI Wellness Platform',
    highlights: [
      'Personalized AI guidance and mood tracking for students',
      'Smart weekly planning assistant',
      'Built for real reflection — not gimmicks',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'AI Integration', 'Netlify'],
    live: 'https://innersky.netlify.app',
    code: `${GITHUB_PROFILE}/innersky-companion`,
    featured: false,
  },
  {
    name: 'FireRisk AI',
    mono: 'FR',
    image: '/projects/firerisk.jpg',
    category: 'AI',
    tagline: 'Forest Fire Risk Engine',
    highlights: [
      'End-to-end ML pipeline reaching ~88% R² on the UCI dataset',
      'Computes FWI indices (FFMC, ISI) dynamically',
      'Served behind a live REST API',
    ],
    stack: ['Python', 'RandomForest', 'FastAPI', 'React', 'Render'],
    live: 'https://firerisk-1.onrender.com',
    code: `${GITHUB_PROFILE}/firerisk`,
    featured: true,
  },
  {
    name: 'MediFlow',
    mono: 'MF',
    image: '/projects/mediflow.jpg',
    category: 'AI',
    tagline: 'AI ER Triage & Resource Allocation',
    highlights: [
      '5-class triage classifier + binary high-acuity model',
      'Agentic backend with autonomous CI/CD',
      'Clinical decision-support across GitHub, Render & Vercel',
    ],
    stack: ['React', 'FastAPI', 'LightGBM', 'Claude API', 'MCP', 'PostgreSQL'],
    live: 'https://mediflow-app-bice.vercel.app',
    code: `${GITHUB_PROFILE}/mediflow`,
    featured: true,
  },
  {
    name: 'MedHive',
    mono: 'MH',
    image: '/projects/medhive.jpg',
    category: 'Backend',
    tagline: 'Healthcare Backend API',
    highlights: [
      'Clean RESTful architecture for healthcare data',
      'Geolocation-based product discovery by region',
      'Locate medicines and equipment near the user',
    ],
    stack: ['Node.js', 'Express', 'REST API', 'Geolocation', 'Docker'],
    live: 'https://medhive-blush.vercel.app',
    code: `${GITHUB_PROFILE}/medhive`,
    featured: false,
  },
]

export const NAV_ITEMS = [
  { id: 'top', label: 'Home', icon: 'Home' },
  { id: 'about', label: 'About', icon: 'User' },
  { id: 'projects', label: 'Projects', icon: 'Briefcase' },
  { id: 'skills', label: 'Skills', icon: 'GraduationCap' },
  { id: 'certifications', label: 'Certifications', icon: 'Award' },
  { id: 'contact', label: 'Contact', icon: 'Mail' },
]
