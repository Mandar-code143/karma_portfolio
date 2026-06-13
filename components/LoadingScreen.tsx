'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const loadingMessages = [
  'Initializing AI Systems...',
  'Loading Neural Networks...',
  'Compiling Machine Learning Models...',
  'Calibrating Computer Vision...',
  'Establishing LLM Connections...',
  'Launching Mandarverse...',
]

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0)
  const [currentMessage, setCurrentMessage] = useState(0)

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          return 100
        }
        return prev + 1
      })
    }, 20)

    const messageInterval = setInterval(() => {
      setCurrentMessage((prev) => {
        if (prev >= loadingMessages.length - 1) {
          clearInterval(messageInterval)
          return loadingMessages.length - 1
        }
        return prev + 1
      })
    }, 350)

    const completeTimeout = setTimeout(() => {
      onComplete()
    }, 2500)

    return () => {
      clearInterval(progressInterval)
      clearInterval(messageInterval)
      clearTimeout(completeTimeout)
    }
  }, [onComplete])

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.1 }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-bg-primary"
      >
        {/* Animated Background Grid */}
        <div className="absolute inset-0 grid-bg opacity-30" />
        
        {/* Glowing Orbs */}
        <div className="absolute w-64 h-64 rounded-full bg-accent-cyan/10 blur-3xl animate-float" />
        <div className="absolute w-48 h-48 rounded-full bg-accent-purple/10 blur-3xl animate-float" style={{ animationDelay: '-3s' }} />
        
        {/* Logo */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: 'backOut' }}
          className="relative mb-8"
        >
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-accent-cyan to-accent-purple flex items-center justify-center glow-cyan">
            <span className="font-heading text-4xl font-bold text-white">MD</span>
          </div>
          <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-accent-cyan via-accent-purple to-accent-cyan opacity-50 blur-lg -z-10 animate-pulse" />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="font-heading text-2xl md:text-3xl font-bold mb-2 gradient-text"
        >
          THE MANDARVERSE
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-text-secondary text-sm mb-8"
        >
          Loading AI Systems Engineer Portfolio
        </motion.p>

        {/* Progress Bar */}
        <div className="w-80 max-w-[90vw] mb-4">
          <div className="h-2 bg-bg-secondary rounded-full overflow-hidden border border-white/10">
            <motion.div
              className="h-full bg-gradient-to-r from-accent-cyan to-accent-purple"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
        </div>

        {/* Progress Percentage */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="font-mono text-accent-cyan text-lg mb-6"
        >
          {progress}%
        </motion.div>

        {/* Loading Messages */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="h-6 flex items-center"
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={currentMessage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="font-mono text-sm text-text-secondary"
            >
              {loadingMessages[currentMessage]}
            </motion.p>
          </AnimatePresence>
        </motion.div>

        {/* Decorative Elements */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 * i, duration: 0.3 }}
              className="w-2 h-2 rounded-full bg-accent-cyan"
              style={{
                animation: `pulse-glow 1.5s ease-in-out infinite`,
                animationDelay: `${i * 0.1}s`,
              }}
            />
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  )
}