'use client'

import { Github, Linkedin, Mail, Heart } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative py-12 border-t border-white/10">
      <div className="absolute inset-0 neural-bg" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Name */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-cyan to-accent-purple flex items-center justify-center">
              <span className="font-heading text-lg font-bold text-white">MD</span>
            </div>
            <div>
              <p className="font-heading font-bold">Mandar Deshmukh</p>
              <p className="text-xs text-text-secondary">AI Systems Engineer</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Mandar-code143"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg glass hover:border-accent-cyan/50 transition-all"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com/in/mandar-deshmukh-48520a345"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg glass hover:border-accent-cyan/50 transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:mandardeshmukh167@gmail.com"
              className="p-2 rounded-lg glass hover:border-accent-cyan/50 transition-all"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          {/* Copyright */}
          <div className="flex items-center gap-2 text-sm text-text-secondary">
            <span>© {currentYear} Mandar Deshmukh. Built with</span>
            <Heart className="w-4 h-4 text-red-500 fill-red-500" />
            <span>and AI</span>
          </div>
        </div>

        {/* Tagline */}
        <div className="mt-8 pt-8 border-t border-white/5 text-center">
          <p className="text-text-secondary text-sm font-mono">
            &quot;Building the future, one AI system at a time.&quot;
          </p>
        </div>
      </div>
    </footer>
  )
}