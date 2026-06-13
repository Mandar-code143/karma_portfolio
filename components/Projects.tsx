'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ExternalLink, Github, X, ArrowRight, Award } from 'lucide-react'
import { projects } from '@/lib/data'

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null)

  return (
    <section id="projects" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 neural-bg" />
      <div className="absolute inset-0 grid-bg opacity-10" />

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent-cyan/50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent-purple/50 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent-cyan font-mono text-sm uppercase tracking-wider">Portfolio</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-2 mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Real-world AI applications that solve problems and deliver impact
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative glass rounded-2xl overflow-hidden cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              {/* Gradient Header */}
              <div className={`h-32 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute top-4 left-4">
                  <span className="text-5xl">{project.icon}</span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 rounded-full bg-black/30 text-xs font-medium">
                    {project.category}
                  </span>
                </div>
                {project.achievement && (
                  <div className="absolute bottom-4 left-4 flex items-center gap-2">
                    <Award className="w-4 h-4 text-accent-gold" />
                    <span className="text-xs font-medium text-white">{project.achievement}</span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-heading text-xl font-bold mb-2 group-hover:text-accent-cyan transition-colors">
                  {project.title}
                </h3>
                <p className="text-text-secondary text-sm mb-4">{project.tagline}</p>
                
                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span key={tech} className="text-xs px-2 py-1 rounded bg-white/5 text-text-secondary">
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 3 && (
                    <span className="text-xs px-2 py-1 rounded bg-white/5 text-text-secondary">
                      +{project.techStack.length - 3}
                    </span>
                  )}
                </div>

                {/* View More */}
                <div className="flex items-center gap-2 text-accent-cyan text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>View Details</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>

              {/* Hover Glow */}
              <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-accent-cyan/30 transition-colors pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25 }}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto glass-strong rounded-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors z-10"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header */}
              <div className={`h-48 bg-gradient-to-br ${selectedProject.gradient} relative`}>
                <div className="absolute inset-0 bg-black/30" />
                <div className="absolute bottom-6 left-6">
                  <span className="text-6xl mb-4 block">{selectedProject.icon}</span>
                  <h3 className="font-heading text-3xl font-bold text-white">{selectedProject.title}</h3>
                  <p className="text-white/80">{selectedProject.tagline}</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                {/* Achievement Badge */}
                {selectedProject.achievement && (
                  <div className="flex items-center gap-2 mb-6 p-4 rounded-xl bg-accent-gold/10 border border-accent-gold/30">
                    <Award className="w-6 h-6 text-accent-gold" />
                    <span className="font-medium text-accent-gold">{selectedProject.achievement}</span>
                  </div>
                )}

                {/* Description */}
                <div className="mb-8">
                  <h4 className="font-heading text-lg font-bold mb-3 text-accent-cyan">Overview</h4>
                  <p className="text-text-secondary leading-relaxed">{selectedProject.fullDescription}</p>
                </div>

                {/* Metrics */}
                <div className="mb-8">
                  <h4 className="font-heading text-lg font-bold mb-3 text-accent-cyan">Key Highlights</h4>
                  <div className="grid grid-cols-3 gap-4">
                    {selectedProject.metrics.map((metric, index) => (
                      <div key={index} className="p-4 rounded-xl bg-white/5 text-center">
                        <div className="text-2xl mb-1">✨</div>
                        <p className="text-sm font-medium">{metric}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="mb-8">
                  <h4 className="font-heading text-lg font-bold mb-3 text-accent-cyan">Tech Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techStack.map((tech) => (
                      <span key={tech} className="px-4 py-2 rounded-lg bg-white/5 border border-white/10">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="flex flex-wrap gap-4">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary px-6 py-3 rounded-xl font-semibold text-white flex items-center gap-2"
                    >
                      <ExternalLink className="w-5 h-5" />
                      Live Demo
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 rounded-xl font-semibold glass border border-white/20 hover:border-accent-cyan/50 transition-all flex items-center gap-2"
                    >
                      <Github className="w-5 h-5" />
                      View Code
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}