import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import TypingEffect from '../components/TypingEffect'
import { projects } from '../data/data'
import { FaGithub, FaEnvelope, FaDownload } from 'react-icons/fa'
import profileImg from '../assets/me.jpg'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
}

export default function Home() {
  const featuredProjects = projects.filter(p => p.featured).slice(0, 3)

  return (
    <div className="min-h-screen">
      <section className="min-h-screen flex items-center justify-center pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex-1 text-center lg:text-left"
            >
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4">
                Augustine Okechukwu Chima
              </h1>
              <div className="text-xl sm:text-2xl md:text-3xl text-accent mb-8 h-12">
                <TypingEffect
                  texts={['Full Stack Developer', 'EdTech Innovator', 'Robotics Tutor']}
                />
              </div>
              <p className="text-text-secondary text-lg max-w-2xl mx-auto lg:mx-0 mb-10">
                I build impactful tech solutions, teach the next generation, and lead innovation.
                Passionate about creating real-world applications that make a difference.
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                <Link to="/projects">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-3 bg-accent text-white rounded-lg font-semibold"
                  >
                    View My Work
                  </motion.button>
                </Link>
                <Link to="/services">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-3 border-2 border-accent text-accent rounded-lg font-semibold"
                  >
                    My Services
                  </motion.button>
                </Link>
                <a
                  href="/resume"
                  target="_blank"
                  className="px-8 py-3 glass text-white rounded-lg font-semibold flex items-center gap-2"
                >
                  <FaDownload /> Resume
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex-1 flex justify-center lg:justify-end"
            >
              <div className="w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={profileImg} 
                  alt="Augustine Chima" 
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="flex justify-center lg:justify-start gap-8 mt-12 text-2xl"
          >
<a href="https://github.com/august-web" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-accent transition-colors">
              <FaGithub />
            </a>
            <a href="mailto:augustinechima17@gmail.com" className="text-text-secondary hover:text-accent transition-colors">
              <FaEnvelope />
            </a>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <motion.div variants={item} className="glass p-8 rounded-xl text-center">
              <h3 className="text-4xl font-bold text-accent mb-2">{projects.length}+</h3>
              <p className="text-text-secondary">Projects Built</p>
            </motion.div>
            <motion.div variants={item} className="glass p-8 rounded-xl text-center">
              <h3 className="text-4xl font-bold text-accent mb-2">300+</h3>
              <p className="text-text-secondary">Students Taught</p>
            </motion.div>
            <motion.div variants={item} className="glass p-8 rounded-xl text-center">
              <h3 className="text-4xl font-bold text-accent mb-2">3+</h3>
              <p className="text-text-secondary">Years Leadership</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Featured Projects</h2>
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {featuredProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={item}
                whileHover={{ y: -10 }}
                className="glass p-6 rounded-xl"
              >
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-text-secondary mb-4">{project.tagline}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
                <Link to="/projects" className="text-accent hover:underline">
                  View Details →
                </Link>
              </motion.div>
            ))}
          </motion.div>
          <div className="text-center mt-8">
            <Link to="/projects" className="px-6 py-3 border-2 border-accent text-accent rounded-lg font-semibold inline-block">
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">Let's Build Something Impactful</h2>
          <p className="text-text-secondary mb-8 max-w-xl mx-auto">
            Have a project, idea, or opportunity? Let's connect and create something amazing together.
          </p>
          <Link to="/contact">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-accent text-white rounded-lg font-semibold"
            >
              Get In Touch
            </motion.button>
          </Link>
        </div>
      </section>
    </div>
  )
}