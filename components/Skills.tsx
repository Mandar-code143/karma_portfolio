'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { skills } from '@/lib/data'

const colorMap: Record<string, string> = {
  cyan: 'text-accent-cyan border-accent-cyan/30 hover:border-accent-cyan bg-accent-cyan/10',
  purple: 'text-accent-purple border-accent-purple/30 hover:border-accent-purple bg-accent-purple/10',
  pink: 'text-pink-500 border-pink-500/30 hover:border-pink-500 bg-pink-500/10',
  blue: 'text-accent-blue border-accent-blue/30 hover:border-accent-blue bg-accent-blue/10',
  green: 'text-accent-green border-accent-green/30 hover:border-accent-green bg-accent-green/10',
  amber: 'text-accent-gold border-accent-gold/30 hover:border-accent-gold bg-accent-gold/10',
}

const iconBgMap: Record<string, string> = {
  cyan: 'from-accent-cyan/20 to-accent-cyan/5',
  purple: 'from-accent-purple/20 to-accent-purple/5',
  pink: 'from-pink-500/20 to-pink-500/5',
  blue: 'from-accent-blue/20 to-accent-blue/5',
  green: 'from-accent-green/20 to-accent-green/5',
  amber: 'from-accent-gold/20 to-accent-gold/5',
}

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)

  return (
    <section id="skills" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 neural-bg" />
      <div className="absolute inset-0 grid-bg opacity-10" />

      {/* Decorative Elements */}
      <motion.div
        className="absolute top-20 left-10 w-32 h-32 rounded-full bg-accent-cyan/5 blur-2xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-40 h-40 rounded-full bg-accent-purple/5 blur-2xl"
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 5, repeat: Infinity, delay: 2 }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent-cyan font-mono text-sm uppercase tracking-wider">Expertise</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-2 mb-4">
            AI <span className="gradient-text">Command Center</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            My tech stack visualized as AI entities — each representing a domain of expertise
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div ref={ref} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.category}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
              onMouseEnter={() => setHoveredSkill(skill.category)}
              onMouseLeave={() => setHoveredSkill(null)}
            >
              <motion.div
                whileHover={{ scale: 1.1, y: -5 }}
                className={`glass rounded-2xl p-4 text-center cursor-pointer transition-all border ${
                  colorMap[skill.color]
                }`}
              >
                {/* AI-Mon Icon */}
                <motion.div
                  animate={hoveredSkill === skill.category ? { scale: [1, 1.2, 1] } : {}}
                  transition={{ duration: 0.3 }}
                  className={`w-16 h-16 mx-auto mb-3 rounded-xl bg-gradient-to-br ${iconBgMap[skill.color]} flex items-center justify-center ai-mon`}
                >
                  <span className="text-3xl">{skill.icon}</span>
                </motion.div>

                {/* Category Name */}
                <h3 className={`font-heading text-sm font-bold mb-2 ${
                  hoveredSkill === skill.category ? `text-${skill.color === 'cyan' ? 'accent-cyan' : skill.color === 'purple' ? 'accent-purple' : skill.color === 'blue' ? 'accent-blue' : skill.color === 'green' ? 'accent-green' : skill.color === 'amber' ? 'accent-gold' : 'pink-500'}`
                  : 'text-white'
                }`}>
                  {skill.category}
                </h3>

                {/* Progress Bar */}
                <div className="w-full h-1.5 bg-bg-secondary rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                    transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                    className={`h-full rounded-full ${
                      skill.color === 'cyan' ? 'bg-accent-cyan' :
                      skill.color === 'purple' ? 'bg-accent-purple' :
                      skill.color === 'blue' ? 'bg-accent-blue' :
                      skill.color === 'green' ? 'bg-accent-green' :
                      skill.color === 'amber' ? 'bg-accent-gold' :
                      'bg-pink-500'
                    }`}
                  />
                </div>
              </motion.div>

              {/* Tooltip */}
              <AnimatePresence>
                {hoveredSkill === skill.category && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute z-20 bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 glass-strong rounded-xl p-3 pointer-events-none"
                  >
                    <div className="text-xs text-text-secondary mb-2 font-mono">
                      {skill.level}% Proficiency
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {skill.items.slice(0, 4).map((item) => (
                        <span key={item} className="text-xs px-2 py-1 rounded bg-white/10">
                          {item}
                        </span>
                      ))}
                    </div>
                    {skill.items.length > 4 && (
                      <div className="text-xs text-text-secondary mt-1">
                        +{skill.items.length - 4} more
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Proficiency Bars */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 max-w-3xl mx-auto"
        >
          <h3 className="font-heading text-xl font-bold mb-6 text-center">Technical Proficiency</h3>
          <div className="space-y-4">
            {skills.map((skill, index) => (
              <div key={skill.category} className="flex items-center gap-4">
                <div className="w-32 text-right">
                  <span className="text-sm font-medium">{skill.category}</span>
                </div>
                <div className="flex-1">
                  <div className="h-2 bg-bg-secondary rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                      transition={{ duration: 1, delay: 0.9 + index * 0.1 }}
                      className={`h-full rounded-full ${
                        skill.color === 'cyan' ? 'bg-gradient-to-r from-accent-cyan to-accent-blue' :
                        skill.color === 'purple' ? 'bg-gradient-to-r from-accent-purple to-pink-500' :
                        skill.color === 'blue' ? 'bg-gradient-to-r from-accent-blue to-accent-purple' :
                        skill.color === 'green' ? 'bg-gradient-to-r from-accent-green to-teal-400' :
                        skill.color === 'amber' ? 'bg-gradient-to-r from-accent-gold to-orange-400' :
                        'bg-gradient-to-r from-pink-500 to-rose-500'
                      }`}
                    />
                  </div>
                </div>
                <div className="w-12 text-right">
                  <span className="text-sm font-mono text-text-secondary">{skill.level}%</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Tech Logos */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-16 text-center"
        >
          <p className="text-text-secondary text-sm mb-4">Technologies I work with</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {['Python', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'FastAPI', 'Node.js', 'OpenCV', 'YOLOv8', 'Git', 'Vercel', 'Tailwind CSS'].map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 1.3 + index * 0.05 }}
                className="px-4 py-2 rounded-lg glass text-sm hover:border-accent-cyan/50 transition-all cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}