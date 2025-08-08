'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface ArtworkFrameProps {
  children: ReactNode
  className?: string
  delay?: number
}

const ArtworkFrame = ({ children, className = '', delay = 0 }: ArtworkFrameProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay }}
      viewport={{ once: true }}
      className={`relative group ${className}`}
    >
      {/* Rainbow Border Effect */}
      <div className="rainbow-border">
        <div className="bg-white rounded-lg overflow-hidden">
          {children}
        </div>
      </div>
      
      {/* Corner Decorations */}
                        <div className="absolute -top-2 -left-2 w-4 h-4 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute -top-2 -right-2 w-4 h-4 bg-gradient-to-br from-primary-500 to-accent-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-gradient-to-br from-accent-400 to-accent-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-gradient-to-br from-primary-300 to-accent-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
                        {/* Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-400/20 via-primary-500/20 to-accent-500/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
    </motion.div>
  )
}

export default ArtworkFrame
