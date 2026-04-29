import { motion } from 'framer-motion'
import { experiences } from '../data/data'
import { FaRobot, FaLaptopCode, FaBrain, FaNetworkWired, FaGlobe, FaPuzzlePiece } from 'react-icons/fa'

const teachingTopics = [
  { name: 'AI Basics', icon: FaBrain, description: 'Introduction to artificial intelligence concepts' },
  { name: 'Coding Fundamentals', icon: FaLaptopCode, description: 'Python, JavaScript, C++ programming' },
  { name: 'Robotics', icon: FaRobot, description: 'Building and programming autonomous robots' },
  { name: 'IoT Development', icon: FaNetworkWired, description: 'Internet of Things projects and applications' },
  { name: 'Web Development', icon: FaGlobe, description: 'Building modern websites and web apps' },
  { name: 'Problem Solving', icon: FaPuzzlePiece, description: 'Computational thinking and algorithms' },
]

export default function EdTech() {
  const teachingExp = experiences.filter(e => e.type === 'teaching')

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">EdTech & Robotics</h1>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Empowering the next generation through hands-on, practical technology education
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass p-8 rounded-xl mb-16"
        >
          <h2 className="text-2xl font-bold mb-6 text-center">My Teaching Approach</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-4 text-accent"><FaPuzzlePiece /></div>
              <h3 className="font-bold mb-2">Hands-On</h3>
              <p className="text-text-secondary text-sm">
                Students learn by building real projects, not just watching lectures
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4 text-accent"><FaLaptopCode /></div>
              <h3 className="font-bold mb-2">Project-Based</h3>
              <p className="text-text-secondary text-sm">
                Each session culminates in a completed project
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4 text-accent"><FaBrain /></div>
              <h3 className="font-bold mb-2">Practical Learning</h3>
              <p className="text-text-secondary text-sm">
                Focus on real-world applications and problem-solving
              </p>
            </div>
          </div>
        </motion.div>

        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-8 text-center">Topics I Teach</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teachingTopics.map((topic, index) => (
              <motion.div
                key={topic.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass p-6 rounded-xl"
              >
                <topic.icon className="text-4xl mb-4 text-accent" />
                <h3 className="font-bold mb-2">{topic.name}</h3>
                <p className="text-text-secondary text-sm">{topic.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-8 text-center">Teaching Experience</h2>
          <div className="space-y-6">
            {teachingExp.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="glass p-6 rounded-xl"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold">{exp.title}</h3>
                    <p className="text-text-secondary">{exp.organization}</p>
                  </div>
                  <span className="text-accent">{exp.period}</span>
                </div>
                <p className="text-text-secondary mb-4">{exp.impact}</p>
                <div className="flex flex-wrap gap-2">
                  {exp.responsibilities.slice(0, 4).map((resp) => (
                    <span key={resp} className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm">
                      {resp.split(' ').slice(0, 3).join(' ')}...
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center glass p-8 rounded-xl"
        >
          <h2 className="text-2xl font-bold mb-4">Student Impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-4xl font-bold text-accent mb-2">300+</h3>
              <p className="text-text-secondary">Students Taught</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold text-accent mb-2">85%</h3>
              <p className="text-text-secondary">Continue to Advanced Programs</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold text-accent mb-2">8-18</h3>
              <p className="text-text-secondary">Age Range</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}