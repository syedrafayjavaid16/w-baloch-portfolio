'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const paintings = [
    {
      id: 1,
      title: "Sunset Serenity",
      category: "Landscape",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
      description: "A peaceful landscape capturing the golden hour"
    },
    {
      id: 2,
      title: "Abstract Harmony",
      category: "Abstract",
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=600&fit=crop",
      description: "Vibrant abstract composition with flowing colors"
    },
    {
      id: 3,
      title: "Floral Dreams",
      category: "Still Life",
      image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&h=600&fit=crop",
      description: "Delicate floral arrangement in soft pastels"
    },
    {
      id: 4,
      title: "Urban Rhythm",
      category: "Contemporary",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
      description: "Modern cityscape with dynamic composition"
    },
    {
      id: 5,
      title: "Ocean Depths",
      category: "Seascape",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
      description: "Deep blue ocean waves in dramatic lighting"
    },
    {
      id: 6,
      title: "Mountain Majesty",
      category: "Landscape",
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=600&fit=crop",
      description: "Majestic mountain peaks at dawn"
    },
    {
      id: 7,
      title: "Color Symphony",
      category: "Abstract",
      image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&h=600&fit=crop",
      description: "Bold color combinations in geometric patterns"
    },
    {
      id: 8,
      title: "Gentle Breeze",
      category: "Impressionist",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
      description: "Soft brushstrokes capturing movement"
    }
  ]

  const categories = ['All', 'Landscape', 'Abstract', 'Still Life', 'Contemporary', 'Seascape', 'Impressionist']

  const [activeCategory, setActiveCategory] = useState('All')

  const filteredPaintings = activeCategory === 'All' 
    ? paintings 
    : paintings.filter(painting => painting.category === activeCategory)

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % filteredPaintings.length)
    }
  }

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? filteredPaintings.length - 1 : selectedImage - 1)
    }
  }

  return (
         <section id="gallery" className="py-20 px-4 sm:px-6 lg:px-8 art-gallery-bg relative overflow-hidden">
       {/* Gallery Background Effects */}
       <div className="absolute inset-0">
                 <motion.div
          animate={{ 
            background: [
              'radial-gradient(circle at 20% 50%, rgba(242, 117, 26, 0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 20%, rgba(14, 165, 233, 0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 40% 80%, rgba(243, 147, 66, 0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 50%, rgba(242, 117, 26, 0.15) 0%, transparent 50%)'
            ]
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute inset-0"
        />
         <div className="absolute inset-0 bg-white/90" />
       </div>
             <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
                     <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
             <span className="gradient-text-pink">Art</span> <span className="gradient-text-purple">Gallery</span>
           </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore a collection of original paintings that capture emotions, stories, and beauty
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category, index) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(category)}
                                           className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-primary-500 to-accent-600 text-white shadow-lg neon-glow'
                  : 'bg-white text-gray-600 border-2 border-gray-200 hover:border-primary-300 hover:shadow-md'
              }`}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filteredPaintings.map((painting, index) => (
                         <motion.div
               key={painting.id}
               layout
               initial={{ opacity: 0, scale: 0.8, y: 50 }}
               whileInView={{ opacity: 1, scale: 1, y: 0 }}
               transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
               viewport={{ once: true, margin: "-100px" }}
               whileHover={{ 
                 scale: 1.05,
                 y: -10,
                 transition: { duration: 0.3 }
               }}
               className="group cursor-pointer"
               onClick={() => setSelectedImage(index)}
             >
                             <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 artwork-frame colorful-shadow">
                <img
                  src={painting.image}
                  alt={painting.title}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-xl font-semibold mb-2">{painting.title}</h3>
                    <p className="text-sm opacity-90">{painting.category}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Lightbox Modal */}
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-4xl max-h-[90vh] bg-white rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              >
                <X size={24} />
              </button>
              
              <div className="relative">
                <img
                  src={filteredPaintings[selectedImage].image}
                  alt={filteredPaintings[selectedImage].title}
                  className="w-full h-auto max-h-[70vh] object-contain"
                />
                
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                >
                  <ChevronLeft size={24} />
                </button>
                
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                >
                  <ChevronRight size={24} />
                </button>
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-serif font-bold mb-2">
                  {filteredPaintings[selectedImage].title}
                </h3>
                <p className="text-gray-600 mb-2">{filteredPaintings[selectedImage].category}</p>
                <p className="text-gray-700">{filteredPaintings[selectedImage].description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  )
}

export default Gallery
