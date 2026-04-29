import { useState } from 'react'
import { motion } from 'framer-motion'
import { experiences } from '../data/data'

const types = ['all', 'teaching', 'leadership', 'volunteer', 'bootcamp', 'workshop', 'tech-program', 'competition', 'award', 'conference'] as const

export default function Experience() {
  const [filter, setFilter] = useState<typeof types[number]>('all')

  const filteredExp = filter === 'all'
    ? experiences
    : experiences.filter(e => e.type === filter)

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'teaching': return 'bg-blue-500'
      case 'leadership': return 'bg-purple-500'
      case 'volunteer': return 'bg-emerald-500'
      case 'bootcamp': return 'bg-orange-500'
      case 'workshop': return 'bg-pink-500'
      case 'competition': return 'bg-yellow-500'
      case 'award': return 'bg-yellow-500'
      case 'conference': return 'bg-cyan-500'
      default: return 'bg-accent'
    }
  }

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Experience & Activities</h1>
          <p className="text-text-secondary text-lg">
            Learning, teaching, and making an impact
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {types.map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filter === type
                  ? 'bg-accent text-white'
                  : 'glass text-text-secondary hover:text-accent'
              }`}
            >
              {type === 'tech-program' ? 'Tech Programs' : type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredExp.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass p-6 rounded-xl"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold">{exp.title}</h3>
                  <p className="text-text-secondary">{exp.organization}</p>
                </div>
                <span className={`px-3 py-1 ${getTypeColor(exp.type)} text-white rounded-full text-xs`}>
                  {exp.type}
                </span>
              </div>
              <p className="text-accent text-sm mb-4">{exp.period} • {exp.role}</p>
              
              <div className="mb-4">
                <h4 className="font-semibold mb-2">Responsibilities</h4>
                <ul className="text-text-secondary text-sm space-y-1">
                  {exp.responsibilities.slice(0, 3).map((resp, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-accent mt-1">•</span>
                      {resp}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {exp.skillsGained.slice(0, 4).map((skill) => (
                  <span key={skill} className="px-2 py-1 bg-accent/10 text-accent rounded text-xs">
                    {skill}
                  </span>
                ))}
              </div>

              <div className="border-t border-accent/20 pt-4">
                <h4 className="font-semibold text-accent mb-1">Impact</h4>
                <p className="text-text-secondary text-sm">{exp.impact}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}