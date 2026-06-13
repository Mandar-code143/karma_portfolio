'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Briefcase, GraduationCap, MapPin, Calendar } from 'lucide-react'
import { experience } from '@/lib/data'

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 neural-bg" />
      <div className="absolute inset-0 grid-bg opacity-10" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent-cyan font-mono text-sm uppercase tracking-wider">Background</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-2 mb-4">
            Experience & <span className="gradient-text">Education</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            My journey of learning, leading, and building
          </p>
        </motion.div>

        {/* Timeline */}
        <div ref={ref} className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent-cyan via-accent-purple to-accent-cyan" />

          <div className="space-y-8">
            {experience.map((exp, index) => (
              <motion.div
                key={exp.role}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className={`relative flex items-start gap-6 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Node */}
                <div className="absolute left-8 md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full bg-bg-primary border-4 border-accent-cyan z-10" />

                {/* Icon */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : { scale: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 + index * 0.15 }}
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 ${
                    exp.type === 'education'
                      ? 'bg-gradient-to-br from-accent-cyan/20 to-accent-cyan/5 border border-accent-cyan/30'
                      : 'bg-gradient-to-br from-accent-purple/20 to-accent-purple/5 border border-accent-purple/30'
                  }`}
                >
                  {exp.type === 'education' ? (
                    <GraduationCap className={`w-8 h-8 ${exp.type === 'education' ? 'text-accent-cyan' : 'text-accent-purple'}`} />
                  ) : (
                    <Briefcase className="w-8 h-8 text-accent-purple" />
                  )}
                </motion.div>

                {/* Content Card */}
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.15 }}
                  className={`flex-1 glass rounded-xl p-6 ${
                    index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'
                  } hover:border-accent-cyan/30 transition-all`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-heading text-xl font-bold">{exp.role}</h3>
                    <span className={`text-xs px-3 py-1 rounded-full ${
                      exp.type === 'education'
                        ? 'bg-accent-cyan/20 text-accent-cyan'
                        : 'bg-accent-purple/20 text-accent-purple'
                    }`}>
                      {exp.type}
                    </span>
                  </div>
                  
                  <p className="text-accent-cyan font-medium mb-2">{exp.organization}</p>
                  
                  <div className="flex items-center gap-4 text-text-secondary text-sm mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {exp.period}
                    </span>
                  </div>
                  
                  <p className="text-text-secondary text-sm">{exp.description}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education Details */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 glass rounded-2xl p-8"
        >
          <h3 className="font-heading text-xl font-bold mb-6 flex items-center gap-3">
            <GraduationCap className="w-6 h-6 text-accent-cyan" />
            Academic Details
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold mb-2">Yeshwantrao Chavan College of Engineering (YCCE)</h4>
              <p className="text-text-secondary text-sm mb-4">Nagpur, Maharashtra</p>
              <div className="flex items-center gap-2 text-sm text-text-secondary">
                <MapPin className="w-4 h-4" />
                <span>2024 - Expected 2028</span>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2">Degree</h4>
              <p className="text-accent-cyan font-medium">B.E. in Artificial Intelligence & Data Science</p>
              <p className="text-text-secondary text-sm mt-1">Currently in 3rd Year (Semester V)</p>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-white/10">
            <h4 className="font-semibold mb-3">Relevant Coursework</h4>
            <div className="flex flex-wrap gap-2">
              {[
                'Data Structures & Algorithms',
                'Object-Oriented Programming',
                'Machine Learning',
                'Computer Vision & Image Processing',
                'Artificial Intelligence & Applications',
                'Web Development',
                'Database Management',
                'Operating Systems',
              ].map((course) => (
                <span key={course} className="px-3 py-1 rounded-lg bg-white/5 text-sm">
                  {course}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-white/10">
            <h4 className="font-semibold mb-3">Academic Memberships</h4>
            <div className="flex flex-wrap gap-2">
              {[
                { name: 'ACM Student Chapter', icon: '💻' },
                { name: 'ISTE Chapter', icon: '📚' },
                { name: 'Code-Titans Tech Society', icon: '🏆' },
                { name: 'IEEE Events', icon: '🎯' },
              ].map((org) => (
                <span key={org.name} className="px-3 py-1 rounded-lg bg-white/5 text-sm flex items-center gap-2">
                  <span>{org.icon}</span>
                  {org.name}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}