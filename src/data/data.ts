export { projects, type Project } from './projects'
export { experiences, type Experience } from './experience'
export { competitions, type Competition } from './competitions'

export interface SkillSet {
  frontend: string[]
  backend: string[]
  tools: string[]
}

export const skills: SkillSet = {
  frontend: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'Framer Motion'],
  backend: ['Node.js', 'Express', 'Firebase', 'REST APIs'],
  tools: ['Git', 'VS Code', 'npm', 'Vite', 'Figma', 'Postman'],
}