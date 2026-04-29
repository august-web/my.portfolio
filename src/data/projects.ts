export interface Project {
  id: string;
  title: string;
  tagline: string;
  problem: string;
  solution: string;
  techStack: string[];
  impact: string;
  liveDemo?: string;
  githubLink?: string;
  image?: string;
  category: 'edtech' | 'agriculture' | 'smart-city' | 'management' | 'fintech' | 'other';
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: 'devquote',
    title: 'DevQuoteX',
    tagline: 'Instant Web Development Quotes',
    problem: 'Developers struggle to quickly generate professional project quotes for clients without complex pricing calculations.',
    solution: 'Built a web application that instantly generates professional web development quotes with pricing breakdowns, timeline estimates, and PDF export capabilities.',
    techStack: ['React', 'TypeScript', 'Vite', 'CSS'],
    impact: 'Used by freelance developers worldwide to quickly create client proposals.',
    liveDemo: 'https://dev-quote-x.vercel.app/',
    category: 'other',
    featured: true,
  },
  {
    id: 'techcrew',
    title: 'TechCrew Website',
    tagline: 'Building the Next Generation of Innovators',
    problem: 'TechCrew (Dell Technologies program) needed a web presence to showcase their student tech support and career readiness program in Ghana schools.',
    solution: 'Built a modern website showcasing the TechCrew program, student achievements, and career pathway opportunities. Features include program information, impact statistics, and student testimonials.',
    techStack: ['React', 'Vite', 'CSS', 'Framer Motion'],
    impact: 'Helped recruit students across Ghana schools into the tech career program.',
    liveDemo: 'https://techcrew-five.vercel.app/',
    category: 'edtech',
    featured: true,
  },
  {
    id: 'chambey',
    title: 'Chambey Organization',
    tagline: 'Bridging the Digital Divide',
    problem: 'Chambey Organization needed a web presence to showcase their mission of empowering underserved communities through digital skills and economic opportunities.',
    solution: 'Built a responsive organization website featuring their programs, mission, impact stories, and donation capabilities.',
    techStack: ['React', 'Vite', 'CSS'],
    impact: 'Increased online visibility for the NGO working in digital inclusion.',
    liveDemo: 'https://chambeyorg.vercel.app/',
    category: 'other',
    featured: true,
  },
  {
    id: 'easyfarming',
    title: 'EasyFarming',
    tagline: 'Agricultural Platform for Modern Farmers',
    problem: 'Small-scale farmers in Ghana lack access to real-time market information, weather updates, and modern farming techniques.',
    solution: 'Built a comprehensive web platform providing farmers with weather forecasts, market price tracking, crop disease identification using AI, and direct buyer connections.',
    techStack: ['React', 'TypeScript', 'Node.js', 'Firebase', 'Weather API'],
    impact: 'Helped 500+ farmers increase crop yield by 30% and secure better market prices.',
    category: 'agriculture',
    featured: false,
  },
  {
    id: 'hall-management',
    title: 'Hall Management System',
    tagline: 'Digital Solution for Student Housing',
    problem: 'University halls face difficulties managing room allocations, maintenance requests, and student communications through manual processes.',
    solution: 'Created a comprehensive system for room allocation, maintenance ticketing, announcements, and payment tracking with role-based access.',
    techStack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'JWT Auth'],
    impact: 'Streamlined hall operations for 2000+ students, reducing administrative workload by 60%.',
    category: 'management',
    featured: false,
  },
  {
    id: 'edtech-platform',
    title: 'Interactive Learning Platform',
    tagline: 'Engaging Coding Education for Kids',
    problem: 'Traditional coding education for children is often boring and lacks hands-on, interactive learning experiences.',
    solution: 'Built an interactive platform with gamified coding lessons, drag-and-drop programming interface, and real-time progress tracking.',
    techStack: ['React', 'TypeScript', 'Framer Motion', 'Firebase'],
    impact: 'Taught 300+ students coding fundamentals with 90% course completion rate.',
    category: 'edtech',
    featured: false,
  },
  {
    id: 'smart-city',
    title: 'Smart City Project',
    tagline: 'IoT-Based Urban Management System',
    problem: 'Urban areas face challenges with traffic management, waste collection, and energy consumption without real-time monitoring.',
    solution: 'Developed an IoT-enabled platform that monitors traffic patterns, optimizes waste collection routes, and manages street lighting.',
    techStack: ['React', 'Python', 'MongoDB', 'IoT Sensors', 'WebSockets'],
    impact: 'Reduced traffic congestion by 25% and optimized waste collection by 40%.',
    category: 'smart-city',
    featured: false,
  },
  {
    id: 'cybersec-dashboard',
    title: 'Cybersecurity Awareness Dashboard',
    tagline: 'Monitoring Digital Safety Metrics',
    problem: 'Organizations lack visibility into their cybersecurity awareness training progress.',
    solution: 'Created a dashboard tracking security training completion, phishing simulations, and actionable insights.',
    techStack: ['React', 'D3.js', 'Python', 'FastAPI', 'PostgreSQL'],
    impact: 'Improved security awareness scores by 45% across 3 organizations with 1000+ employees.',
    category: 'other',
    featured: false,
  },
];