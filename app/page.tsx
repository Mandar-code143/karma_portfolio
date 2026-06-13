'use client'

import { useState, useEffect } from 'react'
import LoadingScreen from '@/components/LoadingScreen'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Skills from '@/components/Skills'
import Projects from '@/components/Projects'
import Hackathons from '@/components/Hackathons'
import Experience from '@/components/Experience'
import GitHub from '@/components/GitHub'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check if we've visited before
    const hasVisited = sessionStorage.getItem('portfolio-visited')
    if (hasVisited) {
      setIsLoading(false)
    }
  }, [])

  const handleLoadingComplete = () => {
    sessionStorage.setItem('portfolio-visited', 'true')
    setIsLoading(false)
  }

  return (
    <main className="min-h-screen bg-bg-primary">
      {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}
      
      <Navbar />
      
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Hackathons />
      <Experience />
      <GitHub />
      <Contact />
      <Footer />
    </main>
  )
}