'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Github, Star, GitFork, ExternalLink } from 'lucide-react'

interface GitHubRepo {
  name: string
  description: string | null
  html_url: string
  stargazers_count: number
  forks_count: number
  language: string | null
}

interface GitHubStats {
  name: string
  bio: string | null
  followers: number
  following: number
  public_repos: number
}

export default function GitHub() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [stats, setStats] = useState<GitHubStats | null>(null)
  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchGitHubData() {
      try {
        // Fetch user stats
        const statsRes = await fetch('https://api.github.com/users/Mandar-code143')
        const statsData = await statsRes.json()
        setStats(statsData)

        // Fetch repos
        const reposRes = await fetch('https://api.github.com/users/Mandar-code143/repos?sort=updated&per_page=6')
        const reposData = await reposRes.json()
        setRepos(reposData)
      } catch (error) {
        console.error('Error fetching GitHub data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchGitHubData()
  }, [])

  const languageColors: Record<string, string> = {
    Python: '#3572A5',
    TypeScript: '#2b7489',
    JavaScript: '#f1e05a',
    HTML: '#e34c26',
    CSS: '#563d7c',
    'Jupyter Notebook': '#DA5B0B',
    Java: '#b07219',
    C: '#555555',
    'C++': '#f34b7d',
  }

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 neural-bg" />
      <div className="absolute inset-0 grid-bg opacity-10" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent-cyan font-mono text-sm uppercase tracking-wider">Open Source</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-2 mb-4">
            Code <span className="gradient-text">Lab</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            My contributions and projects on GitHub
          </p>
        </motion.div>

        {/* GitHub Stats */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          <div className="glass rounded-xl p-6 text-center hover:border-accent-cyan/30 transition-all">
            <Github className="w-8 h-8 text-white mx-auto mb-2" />
            <div className="font-heading text-3xl font-bold text-accent-cyan">
              {loading ? '-' : (stats?.public_repos || 0)}
            </div>
            <p className="text-text-secondary text-sm">Repositories</p>
          </div>
          <div className="glass rounded-xl p-6 text-center hover:border-accent-cyan/30 transition-all">
            <Star className="w-8 h-8 text-accent-gold mx-auto mb-2" />
            <div className="font-heading text-3xl font-bold text-accent-gold">
              {loading ? '-' : '0'}
            </div>
            <p className="text-text-secondary text-sm">Stars Earned</p>
          </div>
          <div className="glass rounded-xl p-6 text-center hover:border-accent-cyan/30 transition-all">
            <GitFork className="w-8 h-8 text-accent-purple mx-auto mb-2" />
            <div className="font-heading text-3xl font-bold text-accent-purple">
              {loading ? '-' : '0'}
            </div>
            <p className="text-text-secondary text-sm">Forks</p>
          </div>
          <div className="glass rounded-xl p-6 text-center hover:border-accent-cyan/30 transition-all">
            <div className="w-8 h-8 rounded-full bg-accent-green/20 flex items-center justify-center mx-auto mb-2">
              <span className="text-accent-green font-bold">+</span>
            </div>
            <div className="font-heading text-3xl font-bold text-accent-green">
              {loading ? '-' : (stats?.followers || 0)}
            </div>
            <p className="text-text-secondary text-sm">Followers</p>
          </div>
        </motion.div>

        {/* Contribution Graph Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="glass rounded-2xl p-6 mb-12"
        >
          <h3 className="font-heading text-lg font-bold mb-4">Contribution Activity</h3>
          <div className="flex gap-1 flex-wrap justify-center">
            {[...Array(52)].map((_, weekIndex) => (
              <div key={weekIndex} className="flex flex-col gap-1">
                {[...Array(7)].map((_, dayIndex) => {
                  const intensity = Math.random()
                  return (
                    <div
                      key={dayIndex}
                      className={`w-3 h-3 rounded-sm ${
                        intensity > 0.7
                          ? 'bg-accent-cyan'
                          : intensity > 0.4
                          ? 'bg-accent-cyan/50'
                          : intensity > 0.1
                          ? 'bg-accent-cyan/25'
                          : 'bg-white/5'
                      }`}
                    />
                  )
                })}
              </div>
            ))}
          </div>
          <p className="text-text-secondary text-xs text-center mt-4">
            Active contributor with regular commits across multiple repositories
          </p>
        </motion.div>

        {/* Top Repositories */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h3 className="font-heading text-xl font-bold mb-6 text-center">Featured Repositories</h3>
          
          <div className="grid md:grid-cols-2 gap-4">
            {loading ? (
              [...Array(4)].map((_, i) => (
                <div key={i} className="glass rounded-xl p-6 animate-pulse">
                  <div className="h-6 w-3/4 bg-white/10 rounded mb-3" />
                  <div className="h-4 w-full bg-white/5 rounded mb-4" />
                  <div className="flex gap-4">
                    <div className="h-4 w-16 bg-white/5 rounded" />
                    <div className="h-4 w-16 bg-white/5 rounded" />
                  </div>
                </div>
              ))
            ) : (
              repos.map((repo, index) => (
                <motion.a
                  key={repo.name}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  className="glass rounded-xl p-6 hover:border-accent-cyan/30 transition-all group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="font-heading text-lg font-bold group-hover:text-accent-cyan transition-colors truncate flex-1 mr-4">
                      {repo.name}
                    </h4>
                    <ExternalLink className="w-4 h-4 text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                  </div>
                  
                  <p className="text-text-secondary text-sm mb-4 line-clamp-2">
                    {repo.description || 'No description available'}
                  </p>
                  
                  <div className="flex items-center gap-4 text-xs text-text-secondary">
                    {repo.language && (
                      <span className="flex items-center gap-1">
                        <span
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: languageColors[repo.language] || '#888' }}
                        />
                        {repo.language}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Star className="w-3 h-3" />
                      {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="w-3 h-3" />
                      {repo.forks_count}
                    </span>
                  </div>
                </motion.a>
              ))
            )}
          </div>
        </motion.div>

        {/* GitHub Profile Link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/Mandar-code143"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-white"
          >
            <Github className="w-5 h-5" />
            View GitHub Profile
          </a>
        </motion.div>
      </div>
    </section>
  )
}