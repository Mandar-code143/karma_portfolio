'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView, useSpring, useTransform } from 'framer-motion'
import { Trophy, Medal, Star, Award } from 'lucide-react'
import { hackathons, stats } from '@/lib/data'

function AnimatedCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const spring = useSpring(0, { mass: 0.8, stiffness: 75, damping: 15 })
  const display = useTransform(spring, (current) => Math.round(current))
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (isInView) {
      spring.set(value)
    }
  }, [isInView, spring, value])

  useEffect(() => {
    return display.on('change', (latest) => {
      setDisplayValue(latest)
    })
  }, [display])

  return (
    <span ref={ref} className="font-heading text-5xl md:text-6xl font-bold">
      {displayValue}
      <span className="text-accent-cyan">{suffix}</span>
    </span>
  )
}

export default function Hackathons() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const getAchievementIcon = (achievement: string) => {
    if (achievement.includes('1st') || achievement.includes('Winner')) {
      return <Trophy className="w-6 h-6 text-accent-gold" />
    }
    if (achievement.includes('Special Mention') || achievement.includes('Finalist')) {
      return <Medal className="w-6 h-6 text-accent-purple" />
    }
    return <Star className="w-6 h-6 text-accent-cyan" />
  }

  const getAchievementColor = (achievement: string) => {
    if (achievement.includes('1st') || achievement.includes('Winner')) {
      return 'border-accent-gold/50 bg-accent-gold/10'
    }
    if (achievement.includes('Special Mention') || achievement.includes('Finalist')) {
      return 'border-accent-purple/50 bg-accent-purple/10'
    }
    return 'border-accent-cyan/50 bg-accent-cyan/10'
  }

  return (
    <section id="hackathons" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 neural-bg" />
      <div className="absolute inset-0 grid-bg opacity-10" />

      {/* Trophy Decorations */}
      <motion.div
        className="absolute top-20 left-10 text-8xl opacity-5"
        animate={{ rotate: [0, 10, 0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        🏆
      </motion.div>
      <motion.div
        className="absolute bottom-20 right-10 text-8xl opacity-5"
        animate={{ rotate: [0, -10, 0, 10, 0] }}
        transition={{ duration: 4, repeat: Infinity, delay: 2 }}
      >
        🏆
      </motion.div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent-cyan font-mono text-sm uppercase tracking-wider">Achievements</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-2 mb-4">
            Hackathon <span className="gradient-text">Arena</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            A track record of competitive excellence and innovation
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className="glass rounded-2xl p-6 text-center hover:border-accent-cyan/30 transition-all"
            >
              <div className="text-4xl mb-3">{stat.icon}</div>
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              <div className="text-text-secondary text-sm mt-2">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Hackathons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {hackathons.map((hackathon, index) => (
            <motion.div
              key={hackathon.name}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              whileHover={{ scale: 1.02, x: 0 }}
              className={`glass rounded-xl p-6 border ${getAchievementColor(hackathon.achievement)} transition-all`}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-white/5 shrink-0">
                  {getAchievementIcon(hackathon.achievement)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-heading text-lg font-bold truncate">{hackathon.name}</h3>
                    {hackathon.type === 'national' && (
                      <span className="px-2 py-0.5 rounded text-xs bg-accent-cyan/20 text-accent-cyan shrink-0">
                        National
                      </span>
                    )}
                  </div>
                  <p className="text-text-secondary text-sm mb-2">{hackathon.organization}</p>
                  <p className="text-text-secondary text-sm mb-3">{hackathon.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-text-secondary font-mono">{hackathon.year}</span>
                    <span className={`text-sm font-medium ${
                      hackathon.achievement.includes('1st') ? 'text-accent-gold' :
                      hackathon.achievement.includes('Special') ? 'text-accent-purple' :
                      'text-accent-cyan'
                    }`}>
                      {hackathon.achievement}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Achievement Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-accent-gold/20 to-transparent border border-accent-gold/30">
            <Trophy className="w-12 h-12 text-accent-gold mx-auto mb-4" />
            <h4 className="font-heading text-xl font-bold mb-2 text-accent-gold">IEEE Recognition</h4>
            <p className="text-text-secondary text-sm">Special Mention at IEEE Smartathon 2.0 among top national engineering teams</p>
          </div>
          <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-accent-cyan/20 to-transparent border border-accent-cyan/30">
            <Medal className="w-12 h-12 text-accent-cyan mx-auto mb-4" />
            <h4 className="font-heading text-xl font-bold mb-2 text-accent-cyan">Competition Winner</h4>
            <p className="text-text-secondary text-sm">1st Prize in Coding Quiz at Compufest, YCCE ACM Student Chapter</p>
          </div>
          <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-accent-purple/20 to-transparent border border-accent-purple/30">
            <Award className="w-12 h-12 text-accent-purple mx-auto mb-4" />
            <h4 className="font-heading text-xl font-bold mb-2 text-accent-purple">Startup Finalist</h4>
            <p className="text-text-secondary text-sm">Round 2 Finalist in 3-round national startup selection program</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}