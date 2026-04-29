import { motion } from 'framer-motion'
import { skills } from '../data/data'

const timeline = [
  { period: '2023 - 2025', title: 'Accra Academy', description: 'Secondary education - Science & Visual Arts' },
  { period: '2024 - 2025', title: 'President, Robotics & Cybersecurity Club', description: 'Led club of 50+ members to competitions' },
  { period: '2023 - Present', title: 'Robotics Tutor', description: 'Taught 300+ students programming and robotics' },
  { period: '2021 - Present', title: 'Self-Taught Full Stack Developer', description: 'Learned via FreeCodeCamp, YouTube, Coursera' },
]

export default function About() {
  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Me</h1>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Full Stack Developer | EdTech Innovator | Robotics Tutor
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-2xl font-bold mb-4">My Story</h2>
            <div className="space-y-4 text-text-secondary">
              <p>
                Augustine Okechukwu Chima is a Full Stack Developer and EdTech Innovator who 
                transitioned from Accra Academy into building real-world tech solutions 
                and teaching robotics and programming.
              </p>
              <p>
                With a passion for technology and innovation, I've developed multiple 
                impactful projects that solve real problems — from agricultural platforms 
                to smart city solutions.
              </p>
              <p>
                As a Robotics Tutor, I'm dedicated to empowering the next generation 
                with technical skills, having taught over 300 students the fundamentals 
                of coding, robotics, and problem-solving.
              </p>
              <p>
                My leadership journey includes serving as President of the Robotics & Cybersecurity Club, 
                where I grew membership by 150% and led my team to victory in regional competitions.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass p-8 rounded-xl"
          >
            <h2 className="text-2xl font-bold mb-6">Skills</h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold mb-3 text-accent">Frontend</h3>
                <div className="flex flex-wrap gap-2">
                  {skills.frontend.map((skill: string) => (
                    <span key={skill} className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-3 text-accent">Backend</h3>
                <div className="flex flex-wrap gap-2">
                  {skills.backend.map((skill: string) => (
                    <span key={skill} className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-3 text-accent">Tools & Others</h3>
                <div className="flex flex-wrap gap-2">
                  {skills.tools.map((skill: string) => (
                    <span key={skill} className="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h2 className="text-2xl font-bold mb-8 text-center">My Journey</h2>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 h-full w-0.5 bg-accent/30"></div>
            <div className="space-y-12">
              {timeline.map((event, index) => (
                <motion.div
                  key={event.period}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className="absolute left-4 w-4 h-4 bg-accent rounded-full md:left-1/2 md:-ml-2"></div>
                  <div className={`ml-12 md:ml-0 md:w-5/12 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'}`}>
                    <div className="glass p-6 rounded-xl">
                      <span className="text-accent text-sm">{event.period}</span>
                      <h3 className="font-bold text-lg mt-1">{event.title}</h3>
                      <p className="text-text-secondary text-sm">{event.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}