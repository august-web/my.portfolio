import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { projects } from '../data/data'

export default function Resume() {
  useEffect(() => {
    const timer = setTimeout(() => window.print(), 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen bg-white text-gray-900 p-8 max-w-4xl mx-auto print:p-0 print:max-w-none">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="print:hidden text-center mb-8"
      >
        <h1 className="text-2xl font-bold mb-2">Generating Resume...</h1>
        <p className="text-gray-500">Your resume will open automatically. If not, click print and save as PDF.</p>
        <button
          onClick={() => window.print()}
          className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg"
        >
          Print / Save as PDF
        </button>
      </motion.div>

      <div className="hidden print:block bg-white text-gray-900 p-8 max-w-4xl">
        {/* Header */}
        <header className="border-b-2 border-gray-800 pb-4 mb-6">
          <h1 className="text-3xl font-bold">Augustine Okechukwu Chima</h1>
          <p className="text-lg text-gray-600 mt-1">Full Stack Developer | EdTech Innovator | Robotics Tutor</p>
          <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-600">
            <span>Accra, Ghana</span>
            <span>•</span>
            <span>augustinechima17@gmail.com</span>
            <span>•</span>
            <span>github.com/august-web</span>
            <span>•</span>
            <span>linkedin.com/in/august-web</span>
          </div>
        </header>

        {/* Summary */}
        <section className="mb-6">
          <h2 className="text-lg font-bold border-b border-gray-300 pb-1 mb-3">PROFESSIONAL SUMMARY</h2>
          <p className="text-sm leading-relaxed">
            Passionate Full Stack Developer and EdTech Innovator with 5+ years of experience building web applications and teaching technology. 
            Proven track record of delivering impactful projects including DevQuoteX, TechCrew Ghana, and Chambey. Award-winning 
            (EdTech StudentPreneur 2026) with strong skills in React, TypeScript, and modern web technologies. 
            Experienced in robotics education, having taught 300+ students, and leading teams in technical competitions.
          </p>
        </section>

        {/* Education */}
        <section className="mb-6">
          <h2 className="text-lg font-bold border-b border-gray-300 pb-1 mb-3">EDUCATION</h2>
          <div className="mb-3">
            <div className="flex justify-between">
              <span className="font-semibold">Accra Academy</span>
              <span className="text-gray-600">2023 - 2025</span>
            </div>
            <p className="text-sm">Secondary Education - Science & Visual Arts</p>
          </div>
        </section>

        {/* Skills */}
        <section className="mb-6">
          <h2 className="text-lg font-bold border-b border-gray-300 pb-1 mb-3">TECHNICAL SKILLS</h2>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <span className="font-semibold">Frontend:</span> React, TypeScript, JavaScript, HTML/CSS, Tailwind CSS, Framer Motion
            </div>
            <div>
              <span className="font-semibold">Backend:</span> Node.js, Express, Firebase, REST APIs
            </div>
            <div>
              <span className="font-semibold">Tools:</span> Git, VS Code, Vite, Figma, Postman
            </div>
            <div>
              <span className="font-semibold">Other:</span> Robotics, Arduino, Python, Teaching, Leadership
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="mb-6">
          <h2 className="text-lg font-bold border-b border-gray-300 pb-1 mb-3">EXPERIENCE</h2>
          
          <div className="mb-4">
            <div className="flex justify-between">
              <span className="font-semibold">AI Facilitator</span>
              <span className="text-gray-600">2025 - Present</span>
            </div>
            <p className="text-sm">KONOV Technologies</p>
            <ul className="text-sm list-disc ml-4 mt-1">
              <li>Facilitate AI and technology training programs</li>
              <li>Design and deliver hands-on tech curriculum</li>
              <li>Mentor students in web development and robotics</li>
            </ul>
          </div>

          <div className="mb-4">
            <div className="flex justify-between">
              <span className="font-semibold">President, Robotics & Cybersecurity Club</span>
              <span className="text-gray-600">2024 - 2025</span>
            </div>
            <p className="text-sm">Accra Academy</p>
            <ul className="text-sm list-disc ml-4 mt-1">
              <li>Led 50+ student members in robotics and cybersecurity projects</li>
              <li>Organized weekly workshops and the annual Tech Innovation Challenge</li>
              <li>Coordinated participation in regional robotics competitions</li>
            </ul>
          </div>

          <div className="mb-4">
            <div className="flex justify-between">
              <span className="font-semibold">Web Developer</span>
              <span className="text-gray-600">Jun - Dec 2024</span>
            </div>
            <p className="text-sm">Accra Academy - InnovoTech Lab</p>
            <ul className="text-sm list-disc ml-4 mt-1">
              <li>Built web projects for the academy</li>
              <li>Developed real-world tech applications</li>
            </ul>
          </div>

          <div className="mb-4">
            <div className="flex justify-between">
              <span className="font-semibold">Robotics Tutor</span>
              <span className="text-gray-600">2023 - Present</span>
            </div>
            <p className="text-sm">Various Schools & KONOV Technologies</p>
            <ul className="text-sm list-disc ml-4 mt-1">
              <li>Teach robotics fundamentals to kids and teens (ages 8-18)</li>
              <li>Design hands-on curriculum with practical projects</li>
              <li>Mentor students in Python, JavaScript, C++</li>
            </ul>
          </div>
        </section>

        {/* Projects */}
        <section className="mb-6">
          <h2 className="text-lg font-bold border-b border-gray-300 pb-1 mb-3">KEY PROJECTS</h2>
          <div className="space-y-3">
            {projects.filter(p => p.featured).map((project) => (
              <div key={project.id}>
                <div className="flex justify-between">
                  <span className="font-semibold">{project.title}</span>
                  {project.liveDemo && (
                    <span className="text-gray-600 text-sm">{project.liveDemo.replace('https://', '')}</span>
                  )}
                </div>
                <p className="text-sm">{project.solution}</p>
                <p className="text-sm text-gray-600">{project.techStack.slice(0, 4).join(', ')}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Awards & Competitions */}
        <section className="mb-6">
          <h2 className="text-lg font-bold border-b border-gray-300 pb-1 mb-3">AWARDS & RECOGNITION</h2>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="font-semibold">EdTech StudentPreneur Award</span>
              <span className="text-gray-600">2026</span>
            </div>
            <p className="text-sm">Studentpreneur Innovation Festival Ghana - Winner</p>
            
            <div className="mt-3">
              <p className="text-sm font-semibold">Other Participations:</p>
              <p className="text-sm text-gray-600">Harvard HSIL Hackathon, PyCon Africa, ACity Tech Expo, Ghana Robotics Competition, AirTAD</p>
            </div>
          </div>
        </section>

        {/* Footer note */}
        <div className="print:hidden mt-8 p-4 bg-gray-100 rounded-lg text-center">
          <p className="text-gray-600 text-sm">
            To save as PDF: Press Ctrl+P (or Cmd+P on Mac), select "Save as PDF" as destination.
          </p>
        </div>
      </div>
    </div>
  )
}