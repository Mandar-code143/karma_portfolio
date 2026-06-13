'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { journeyPhases, personalInfo } from '@/lib/data'

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 neural-bg" />
      <div className="absolute inset-0 grid-bg opacity-20" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent-cyan font-mono text-sm uppercase tracking-wider">About Me</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-2 mb-4">
            The <span className="gradient-text">Mandarverse</span> Journey
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            From curious student to AI builder — my journey through the world of artificial intelligence
          </p>
        </motion.div>

        {/* Bio Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass rounded-2xl p-8 mb-16 max-w-4xl mx-auto"
        >
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-accent-cyan to-accent-purple flex items-center justify-center shrink-0 glow-cyan">
              <span className="font-heading text-4xl font-bold">MD</span>
            </div>
            <div className="text-center md:text-left">
              <h3 className="font-heading text-2xl font-bold mb-2">{personalInfo.name}</h3>
              <p className="text-accent-cyan font-mono text-sm mb-4">{personalInfo.title}</p>
              <p className="text-text-secondary leading-relaxed">{personalInfo.bio}</p>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-4">
                <span className="badge">{personalInfo.location}</span>
                <span className="badge">YCCE Nagpur</span>
                <span className="badge">B.E. AI & Data Science</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Journey Timeline */}
        <div ref={ref} className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-accent-cyan via-accent-purple to-accent-cyan hidden md:block" />
          
          <div className="space-y-12 md:space-y-0">
            {journeyPhases.map((phase, index) => (
              <motion.div
                key={phase.phase}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.15 }}
                className={`relative flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Node */}
                <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-accent-cyan border-4 border-bg-primary hidden md:block z-10" />
                
                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
                  <div className="glass rounded-xl p-6 hover:border-accent-cyan/30 transition-all tilt-card">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-4xl">{phase.icon}</span>
                      <div>
                        <h3 className="font-heading text-lg font-bold text-accent-cyan">{phase.phase}</h3>
                        <span className="text-text-secondary text-sm font-mono">{phase.year}</span>
                      </div>
                    </div>
                    <p className="text-text-secondary">{phase.description}</p>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quick Facts */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="glass rounded-xl p-6 text-center hover:border-accent-cyan/30 transition-all">
            <div className="text-4xl mb-3">🎓</div>
            <h4 className="font-heading text-lg font-bold mb-2">Education</h4>
            <p className="text-text-secondary text-sm">B.E. AI & Data Science at YCCE Nagpur (2024-2028)</p>
          </div>
          <div className="glass rounded-xl p-6 text-center hover:border-accent-cyan/30 transition-all">
            <div className="text-4xl mb-3">💼</div>
            <h4 className="font-heading text-lg font-bold mb-2">Leadership</h4>
            <p className="text-text-secondary text-sm">Co-Head of Sponsorship @ Code-Titans Tech Society</p>
          </div>
          <div className="glass rounded-xl p-6 text-center hover:border-accent-cyan/30 transition-all">
            <div className="text-4xl mb-3">🌟</div>
            <h4 className="font-heading text-lg font-bold mb-2">Recognition</h4>
            <p className="text-text-secondary text-sm">IEEE Smartathon 2.0 Special Mention Award</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}