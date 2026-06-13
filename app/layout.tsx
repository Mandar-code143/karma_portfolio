import type { Metadata } from 'next'
import { Inter, Orbitron, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const orbitron = Orbitron({ 
  subsets: ['latin'],
  variable: '--font-orbitron',
})

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ['latin'],
  variable: '--font-jetbrains',
})

export const metadata: Metadata = {
  title: 'Mandar Deshmukh | AI Systems Engineer',
  description: 'AI Systems Engineer specializing in Computer Vision, LLMs, and Full-Stack Development. Building AI-Powered Products and Intelligent Applications.',
  keywords: ['AI Engineer', 'Machine Learning', 'Computer Vision', 'Full-Stack Developer', 'Portfolio', 'YCCE', 'Nagpur'],
  authors: [{ name: 'Mandar Deshmukh' }],
  openGraph: {
    title: 'Mandar Deshmukh | AI Systems Engineer',
    description: 'Building AI-Powered Products, Computer Vision Systems & Intelligent Applications',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mandar Deshmukh | AI Systems Engineer',
    description: 'Building AI-Powered Products, Computer Vision Systems & Intelligent Applications',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${orbitron.variable} ${jetbrainsMono.variable}`}>
      <body className="font-body antialiased">
        {children}
      </body>
    </html>
  )
}