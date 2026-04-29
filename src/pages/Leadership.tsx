import { motion } from 'framer-motion'
import { experiences } from '../data/data'
import { FaTrophy, FaUsers, FaCalendarAlt, FaShieldAlt, FaAward } from 'react-icons/fa'

export default function Leadership() {
  const leadershipExp = experiences.filter(e => e.type === 'leadership')

  const initiatives = [
    { title: 'Tech Innovation Challenge', description: 'Initiated annual tech competition at Accra Academy', impact: 'Received 200+ participants from 10+ schools', icon: FaTrophy },
    { title: 'Robotics Workshop Series', description: 'Organized weekly workshops for club members', impact: 'Covered Python, C++, and Arduino programming', icon: FaCalendarAlt },
    { title: 'Cyber Safety Campaign', description: 'Led cybersecurity awareness sessions', impact: 'Educated 500+ students on digital safety', icon: FaShieldAlt },
  ]

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Leadership</h1>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Leading teams, inspiring innovation, and making an impact
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass p-8 rounded-xl"
          >
            <div className="flex items-center gap-4 mb-6">
              <FaTrophy className="text-4xl text-accent" />
              <div>
                <h2 className="text-2xl font-bold">President</h2>
                <p className="text-accent">Robotics & Cybersecurity Club</p>
                <p className="text-text-secondary">Accra Academy • 2022 - 2024</p>
              </div>
            </div>
            <p className="text-text-secondary mb-6">
              As President, I led a club of 50+ student members, organizing workshops, 
              coordinating competitions, and driving innovation initiatives.
            </p>
            <div>
              <h3 className="font-bold mb-3">Key Achievements</h3>
              <ul className="space-y-2 text-text-secondary">
                <li className="flex items-start gap-2">
                  <FaAward className="text-yellow-500 mt-1" />
                  Grew club membership by 150%
                </li>
                <li className="flex items-start gap-2">
                  <FaAward className="text-yellow-500 mt-1" />
                  Won 3 regional robotics competitions
                </li>
                <li className="flex items-start gap-2">
                  <FaAward className="text-yellow-500 mt-1" />
                  Initiated annual Tech Innovation Challenge
                </li>
                <li className="flex items-start gap-2">
                  <FaAward className="text-yellow-500 mt-1" />
                  Secured sponsorship for club resources
                </li>
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <div className="glass p-8 rounded-xl">
              <h3 className="text-xl font-bold mb-4">Initiatives Started</h3>
              <div className="space-y-4">
                {initiatives.map((init) => (
                  <div key={init.title} className="flex gap-4 border-l-2 border-accent pl-4">
                    <init.icon className="text-xl text-accent mt-1" />
                    <div>
                      <h4 className="font-semibold">{init.title}</h4>
                      <p className="text-text-secondary text-sm">{init.description}</p>
                      <p className="text-accent text-sm mt-1">{init.impact}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass p-8 rounded-xl">
              <h3 className="text-xl font-bold mb-4">Skills Demonstrated</h3>
              <div className="flex flex-wrap gap-2">
                {['Leadership', 'Team Management', 'Event Planning', 'Public Speaking', 'Budget Management', 'Communication', 'Problem Solving', 'Strategic Planning'].map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h2 className="text-2xl font-bold mb-8 text-center">Leadership Timeline</h2>
          <div className="space-y-6">
            {leadershipExp.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                className="glass p-6 rounded-xl"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold">{exp.title}</h3>
                    <p className="text-text-secondary">{exp.organization}</p>
                  </div>
                  <span className="text-accent">{exp.period}</span>
                </div>
                
                <div className="mb-4">
                  <h4 className="font-semibold mb-2">Responsibilities</h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {exp.responsibilities.map((resp) => (
                      <li key={resp} className="flex items-start gap-2 text-text-secondary text-sm">
                        <FaUsers className="text-accent mt-1" />
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-accent/20 pt-4">
                  <h4 className="font-semibold text-accent mb-1">Impact</h4>
                  <p className="text-text-secondary">{exp.impact}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}