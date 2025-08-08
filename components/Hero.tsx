'use client'

import { motion } from 'framer-motion'
import { ChevronDown, Palette, Brush, Heart } from 'lucide-react'

const Hero = () => {
  const scrollToGallery = () => {
    document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
             {/* Background Elements */}
       <div className="absolute inset-0">
         <motion.div
           animate={{ rotate: 360 }}
           transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
           className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-primary-200 to-accent-200 rounded-full opacity-20"
         />
         <motion.div
           animate={{ rotate: -360 }}
           transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
           className="absolute bottom-20 right-20 w-24 h-24 bg-gradient-to-r from-accent-300 to-primary-300 rounded-full opacity-20"
         />
         <motion.div
           animate={{ y: [0, -20, 0] }}
           transition={{ duration: 4, repeat: Infinity }}
           className="absolute top-1/2 left-1/4 w-16 h-16 bg-gradient-to-r from-primary-400 to-accent-400 rounded-full opacity-30"
         />
         {/* Additional floating elements */}
         <motion.div
           animate={{ 
             y: [0, -30, 0],
             rotate: [0, 180, 360]
           }}
           transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
           className="absolute top-1/3 right-1/4 w-8 h-8 bg-gradient-to-r from-accent-500 to-primary-500 rounded-full opacity-40"
         />
         <motion.div
           animate={{ 
             x: [0, 30, 0],
             scale: [1, 1.2, 1]
           }}
           transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
           className="absolute bottom-1/3 left-1/3 w-12 h-12 bg-gradient-to-r from-primary-300 to-accent-300 rounded-full opacity-25"
         />
         {/* Sparkle effects */}
         {[...Array(5)].map((_, i) => (
           <motion.div
             key={i}
             animate={{
               opacity: [0, 1, 0],
               scale: [0, 1, 0],
               rotate: [0, 360]
             }}
             transition={{
               duration: 3,
               delay: i * 0.5,
               repeat: Infinity,
               ease: "easeInOut"
             }}
             className="absolute w-2 h-2 bg-yellow-400 rounded-full"
             style={{
               left: `${20 + i * 15}%`,
               top: `${30 + i * 10}%`,
             }}
           />
         ))}
       </div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-4xl mx-auto"
        >
          {/* Main Title */}
                     <motion.h1
             initial={{ opacity: 0, scale: 0.8 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 1, delay: 0.2 }}
             className="text-5xl md:text-7xl font-serif font-bold mb-6"
           >
             <span className="gradient-text-gold">Wania's</span>
             <br />
             <span className="gradient-text-purple">Art World</span>
           </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed"
          >
            Discover the beauty of creativity through stunning paintings and artistic expressions
          </motion.p>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex flex-wrap justify-center gap-8 mb-12"
          >
            {[
              { icon: Palette, text: 'Original Artwork' },
              { icon: Brush, text: 'Handcrafted' },
              { icon: Heart, text: 'Made with Love' },
            ].map((feature, index) => (
              <motion.div
                key={feature.text}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="flex flex-col items-center space-y-2"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-600">{feature.text}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
                         <motion.button
               whileHover={{ scale: 1.05 }}
               whileTap={{ scale: 0.95 }}
               onClick={scrollToGallery}
               className="px-8 py-4 bg-gradient-to-r from-primary-600 to-accent-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 neon-glow"
             >
               View Gallery
             </motion.button>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border-2 border-primary-600 text-primary-600 font-semibold rounded-full hover:bg-primary-600 hover:text-white transition-all duration-300"
            >
              Get in Touch
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.button
            onClick={scrollToGallery}
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-gray-400 hover:text-primary-600 transition-colors duration-200"
          >
            <ChevronDown size={24} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
