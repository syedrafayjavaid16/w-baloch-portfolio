'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Play, Pause, Star } from 'lucide-react'

const ShowcaseSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)

  const featuredArtworks = [
    {
      id: 1,
      title: "Golden Sunset",
      artist: "Wania Ahmed",
      category: "Landscape",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=800&fit=crop",
      description: "A breathtaking landscape capturing the magical golden hour",
      price: "$2,500",
      rating: 5,
      technique: "Oil on Canvas",
      dimensions: "36\" x 48\""
    },
    {
      id: 2,
      title: "Abstract Dreams",
      artist: "Wania Ahmed",
      category: "Abstract",
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=1200&h=800&fit=crop",
      description: "Vibrant abstract composition exploring color and movement",
      price: "$1,800",
      rating: 5,
      technique: "Acrylic on Canvas",
      dimensions: "40\" x 40\""
    },
    {
      id: 3,
      title: "Floral Symphony",
      artist: "Wania Ahmed",
      category: "Still Life",
      image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1200&h=800&fit=crop",
      description: "Delicate floral arrangement in soft, dreamy pastels",
      price: "$1,200",
      rating: 5,
      technique: "Watercolor",
      dimensions: "24\" x 36\""
    },
    {
      id: 4,
      title: "Urban Poetry",
      artist: "Wania Ahmed",
      category: "Contemporary",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&h=800&fit=crop",
      description: "Modern cityscape with dynamic composition and bold colors",
      price: "$3,200",
      rating: 5,
      technique: "Mixed Media",
      dimensions: "48\" x 60\""
    }
  ]

  useEffect(() => {
    if (!isPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % featuredArtworks.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isPlaying, featuredArtworks.length])

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % featuredArtworks.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + featuredArtworks.length) % featuredArtworks.length)
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 via-gray-800 to-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ 
            background: [
              'radial-gradient(circle at 20% 50%, rgba(242, 117, 26, 0.2) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 20%, rgba(14, 165, 233, 0.2) 0%, transparent 50%)',
              'radial-gradient(circle at 40% 80%, rgba(243, 147, 66, 0.2) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 50%, rgba(242, 117, 26, 0.2) 0%, transparent 50%)'
            ]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute inset-0"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
                     <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-white">
             Featured <span className="gradient-text-gold">Masterpieces</span>
           </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Discover the finest collection of original artworks, each telling a unique story
          </p>
        </motion.div>

        {/* Slider Container */}
        <div className="relative">
          {/* Main Slider */}
          <div className="relative h-[600px] md:h-[700px] rounded-3xl overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <div className="relative h-full">
                  {/* Background Image */}
                  <motion.div
                    initial={{ scale: 1.2 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.2 }}
                    className="absolute inset-0"
                  >
                    <img
                      src={featuredArtworks[currentIndex].image}
                      alt={featuredArtworks[currentIndex].title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  </motion.div>

                  {/* Content Overlay */}
                  <div className="absolute inset-0 flex items-end">
                    <div className="w-full p-8 md:p-12">
                      <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="max-w-2xl"
                      >
                        {/* Category Badge */}
                        <motion.div
                          initial={{ opacity: 0, x: -30 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.6, delay: 0.4 }}
                          className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-4"
                        >
                          {featuredArtworks[currentIndex].category}
                        </motion.div>

                        {/* Title */}
                        <motion.h3
                          initial={{ opacity: 0, y: 30 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.8, delay: 0.5 }}
                          className="text-4xl md:text-6xl font-serif font-bold text-white mb-4"
                        >
                          {featuredArtworks[currentIndex].title}
                        </motion.h3>

                        {/* Artist */}
                        <motion.p
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, delay: 0.6 }}
                          className="text-xl text-gray-300 mb-4"
                        >
                          by {featuredArtworks[currentIndex].artist}
                        </motion.p>

                        {/* Description */}
                        <motion.p
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, delay: 0.7 }}
                          className="text-lg text-gray-300 mb-6"
                        >
                          {featuredArtworks[currentIndex].description}
                        </motion.p>

                        {/* Details Grid */}
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, delay: 0.8 }}
                          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6"
                        >
                          <div className="text-center p-3 bg-white/10 backdrop-blur-sm rounded-lg">
                            <div className="text-white font-semibold">{featuredArtworks[currentIndex].price}</div>
                            <div className="text-gray-300 text-sm">Price</div>
                          </div>
                          <div className="text-center p-3 bg-white/10 backdrop-blur-sm rounded-lg">
                            <div className="flex items-center justify-center text-yellow-400 mb-1">
                              {[...Array(featuredArtworks[currentIndex].rating)].map((_, i) => (
                                <Star key={i} size={16} fill="currentColor" />
                              ))}
                            </div>
                            <div className="text-gray-300 text-sm">Rating</div>
                          </div>
                          <div className="text-center p-3 bg-white/10 backdrop-blur-sm rounded-lg">
                            <div className="text-white font-semibold">{featuredArtworks[currentIndex].technique}</div>
                            <div className="text-gray-300 text-sm">Technique</div>
                          </div>
                          <div className="text-center p-3 bg-white/10 backdrop-blur-sm rounded-lg">
                            <div className="text-white font-semibold">{featuredArtworks[currentIndex].dimensions}</div>
                            <div className="text-gray-300 text-sm">Size</div>
                          </div>
                        </motion.div>

                        {/* CTA Button */}
                                                 <motion.button
                           initial={{ opacity: 0, scale: 0.8 }}
                           animate={{ opacity: 1, scale: 1 }}
                           transition={{ duration: 0.6, delay: 0.9 }}
                           whileHover={{ scale: 1.05 }}
                           whileTap={{ scale: 0.95 }}
                           className="px-8 py-4 bg-gradient-to-r from-primary-500 to-accent-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 neon-glow"
                         >
                           View Details
                         </motion.button>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="absolute top-1/2 left-4 transform -translate-y-1/2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevSlide}
              className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300"
            >
              <ChevronLeft size={24} />
            </motion.button>
          </div>

          <div className="absolute top-1/2 right-4 transform -translate-y-1/2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextSlide}
              className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300"
            >
              <ChevronRight size={24} />
            </motion.button>
          </div>

          {/* Play/Pause Button */}
          <div className="absolute top-4 right-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300"
            >
              {isPlaying ? <Pause size={20} /> : <Play size={20} />}
            </motion.button>
          </div>

          {/* Dots Indicator */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
            <div className="flex space-x-3">
              {featuredArtworks.map((_, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.8 }}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'bg-white scale-125' 
                      : 'bg-white/50 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
            <motion.div
              key={currentIndex}
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 5, ease: "linear" }}
              className="h-full bg-gradient-to-r from-primary-500 to-accent-500"
            />
          </div>
        </div>

        {/* Thumbnail Preview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {featuredArtworks.map((artwork, index) => (
            <motion.div
              key={artwork.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => goToSlide(index)}
              className={`relative cursor-pointer rounded-xl overflow-hidden transition-all duration-300 ${
                index === currentIndex ? 'ring-2 ring-primary-500' : ''
              }`}
            >
              <img
                src={artwork.image}
                alt={artwork.title}
                className="w-full h-24 object-cover"
              />
              <div className="absolute inset-0 bg-black/40 hover:bg-black/20 transition-all duration-300" />
              <div className="absolute bottom-2 left-2 right-2">
                <div className="text-white text-xs font-medium truncate">{artwork.title}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default ShowcaseSlider
