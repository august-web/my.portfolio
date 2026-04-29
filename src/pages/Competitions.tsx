import { motion } from 'framer-motion'
import { competitions } from '../data/data'

const getOutcomeColor = (outcome: string) => {
  switch (outcome) {
    case 'Winner': return 'bg-yellow-500'
    case 'Runner-up': return 'bg-gray-400'
    case 'Finalist': return 'bg-blue-500'
    default: return 'bg-accent'
  }
}

export default function Competitions() {
  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Achievements</h1>
          <p className="text-text-secondary text-lg">
            Competition results and recognition
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {competitions.map((comp, index) => (
            <motion.div
              key={comp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass p-6 rounded-xl"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-bold">{comp.eventName}</h3>
                <span className={`px-3 py-1 ${getOutcomeColor(comp.outcome)} text-white rounded-full text-xs`}>
                  {comp.outcome}
                </span>
              </div>
              <p className="text-accent text-sm mb-2">{comp.date}</p>
              <p className="text-text-secondary text-sm mb-4">{comp.organization}</p>
              
              <div className="space-y-2 mb-4">
                <div>
                  <span className="text-text-secondary text-sm">Role: </span>
                  <span className="text-white text-sm">{comp.role}</span>
                </div>
                <div>
                  <span className="text-text-secondary text-sm">Project: </span>
                  <span className="text-white text-sm">{comp.projectPresented}</span>
                </div>
                {comp.location && (
                  <div>
                    <span className="text-text-secondary text-sm">Location: </span>
                    <span className="text-white text-sm">{comp.location}</span>
                  </div>
                )}
              </div>

              <div className="border-t border-accent/20 pt-4">
                <p className="text-text-secondary text-sm italic">"{comp.keyTakeaway}"</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}