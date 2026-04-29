export interface Skill {
  category: string;
  items: {
    name: string;
    level: number; // 1-100
    icon?: string;
  }[];
}

export const skills: Skill[] = [
  {
    category: 'Frontend Development',
    items: [
      { name: 'React', level: 90 },
      { name: 'TypeScript', level: 85 },
      { name: 'JavaScript (ES6+)', level: 92 },
      { name: 'HTML5 & CSS3', level: 95 },
      { name: 'Tailwind CSS', level: 88 },
      { name: 'Framer Motion', level: 80 },
    ],
  },
  {
    category: 'Backend Development',
    items: [
      { name: 'Node.js', level: 82 },
      { name: 'Express.js', level: 78 },
      { name: 'Firebase', level: 85 },
      { name: 'REST APIs', level: 88 },
      { name: 'GraphQL (Basics)', level: 65 },
    ],
  },
  {
    category: 'Tools & Technologies',
    items: [
      { name: 'Git & GitHub', level: 90 },
      { name: 'VS Code', level: 95 },
      { name: 'npm/yarn', level: 85 },
      { name: 'Vite', level: 82 },
      { name: 'Figma (UI Design)', level: 75 },
      { name: 'Postman', level: 80 },
    ],
  },
  {
    category: 'Robotics & IoT',
    items: [
      { name: 'Arduino', level: 85 },
      { name: 'Raspberry Pi', level: 78 },
      { name: 'IoT Sensors', level: 80 },
      { name: 'Robot Programming', level: 88 },
      { name: 'Circuit Design', level: 75 },
    ],
  },
  {
    category: 'Soft Skills',
    items: [
      { name: 'Teaching & Mentoring', level: 95 },
      { name: 'Leadership', level: 92 },
      { name: 'Communication', level: 90 },
      { name: 'Problem Solving', level: 93 },
      { name: 'Team Collaboration', level: 91 },
      { name: 'Project Management', level: 85 },
    ],
  },
];
