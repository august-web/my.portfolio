import { motion } from 'framer-motion'
import { FaLaptopCode, FaRobot, FaChalkboardTeacher, FaGlobe, FaMobileAlt, FaSearchDollar } from 'react-icons/fa'

const services = [
  {
    id: 'web-dev',
    title: 'Web Development',
    description: 'Custom websites and web applications built with modern technologies. Fast, responsive, and user-friendly.',
    icon: FaLaptopCode,
    features: ['React & TypeScript', 'Responsive Design', 'Performance Optimization', 'CMS Integration'],
  },
  {
    id: 'edtech',
    title: 'EdTech Solutions',
    description: 'Interactive learning platforms and educational technology solutions for schools and organizations.',
    icon: FaChalkboardTeacher,
    features: ['E-Learning Platforms', 'Gamified Learning', 'Progress Tracking', 'Student Management'],
  },
  {
    id: 'robotics',
    title: 'Robotics Training',
    description: 'Hands-on robotics education and curriculum design for schools and tech centers.',
    icon: FaRobot,
    features: ['Arduino & Pi', 'Curriculum Design', 'Competition Prep', 'Teacher Training'],
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    description: 'User-centered design for web and mobile applications with focus on accessibility.',
    icon: FaMobileAlt,
    features: ['Wireframing', 'Prototyping', 'User Research', 'Design Systems'],
  },
  {
    id: 'consulting',
    title: 'Tech Consulting',
    description: 'Advice on technology adoption, digital transformation, and tech strategy.',
    icon: FaSearchDollar,
    features: ['Tech Strategy', 'Digital Transformation', 'Team Training', 'Process Automation'],
  },
  {
    id: 'branding',
    title: 'Brand Identity',
    description: 'Visual branding and graphic design services for startups and small businesses.',
    icon: FaGlobe,
    features: ['Logo Design', 'Brand Guidelines', 'Marketing Materials', 'Social Media'],
  },
]

export default function Services() {
  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Services</h1>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Creating impact through technology. Here's how I can help you or your organization.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass p-6 rounded-xl"
            >
              <service.icon className="text-3xl text-accent mb-4" />
              <h3 className="text-xl font-bold mb-2">{service.title}</h3>
              <p className="text-text-secondary text-sm mb-4">{service.description}</p>
              <ul className="space-y-1">
                {service.features.map((feature) => (
                  <li key={feature} className="text-text-secondary text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center glass p-8 rounded-xl"
        >
          <h2 className="text-2xl font-bold mb-4">Let's Work Together</h2>
          <p className="text-text-secondary mb-6 max-w-lg mx-auto">
            Have a project in mind or need help with something? I'd love to hear about it.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-3 bg-accent text-white rounded-lg font-semibold hover:bg-accent/90 transition-colors"
          >
            Get In Touch
          </a>
        </motion.div>
      </div>
    </div>
  )
}