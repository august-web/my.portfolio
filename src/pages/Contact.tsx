import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { FaGithub, FaLinkedin, FaEnvelope, FaPaperPlane, FaCheck, FaTimes } from 'react-icons/fa'

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')

    try {
      await emailjs.sendForm(
        'service_portfolio',
        'template_portfolio',
        formRef.current!,
        'public_key'
      )
      setStatus('success')
      setFormData({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Me</h1>
          <p className="text-text-secondary text-lg max-w-xl mx-auto">
            Have a project, idea, or opportunity? Let's build something impactful together.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass p-8 rounded-xl mb-8">
              <h2 className="text-2xl font-bold mb-6">Get In Touch</h2>
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-secondary border border-accent/20 rounded-lg focus:outline-none focus:border-accent"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-secondary border border-accent/20 rounded-lg focus:outline-none focus:border-accent"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-secondary border border-accent/20 rounded-lg focus:outline-none focus:border-accent resize-none"
                    placeholder="Tell me about your project or idea..."
                  />
                </div>
                <motion.button
                  type="submit"
                  disabled={status === 'sending'}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-8 py-3 bg-accent text-white rounded-lg font-semibold disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {status === 'sending' ? (
                    'Sending...'
                  ) : (
                    <>
                      <FaPaperPlane /> Send Message
                    </>
                  )}
                </motion.button>
                {status === 'success' && (
                  <p className="text-emerald-400 text-center flex items-center justify-center gap-2">
                    <FaCheck /> Message sent successfully!
                  </p>
                )}
                {status === 'error' && (
                  <p className="text-red-400 text-center flex items-center justify-center gap-2">
                    <FaTimes /> Failed to send message. Please try again.
                  </p>
                )}
              </form>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-8"
          >
            <div className="glass p-8 rounded-xl">
              <h2 className="text-2xl font-bold mb-6">Other Ways to Connect</h2>
              <div className="space-y-4">
                <a
                  href="https://github.com/august-web"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-secondary rounded-lg hover:bg-accent/10 transition-colors"
                >
                  <FaGithub className="text-2xl" />
                  <div>
                    <p className="font-semibold">GitHub</p>
                    <p className="text-text-secondary text-sm">Check out my code</p>
                  </div>
                </a>
                <a
                  href="https://linkedin.com/in/august-web"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-secondary rounded-lg hover:bg-accent/10 transition-colors"
                >
                  <FaLinkedin className="text-2xl" />
                  <div>
                    <p className="font-semibold">LinkedIn</p>
                    <p className="text-text-secondary text-sm">Let's connect</p>
                  </div>
                </a>
                <a
                  href="mailto:augustinechima17@gmail.com"
                  className="flex items-center gap-4 p-4 bg-secondary rounded-lg hover:bg-accent/10 transition-colors"
                >
                  <FaEnvelope className="text-2xl" />
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-text-secondary text-sm">augustinechima17@gmail.com</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="glass p-8 rounded-xl">
              <h2 className="text-2xl font-bold mb-4">Availability</h2>
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></span>
                <p>Open to new opportunities</p>
              </div>
              <p className="text-text-secondary mt-4">
                I'm currently available for freelance projects, collaborations, and full-time opportunities.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}