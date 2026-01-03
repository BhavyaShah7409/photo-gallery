"use client"

import { useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

const galleryImages = [
  {
    id: 1,
    src: "/gallery-photo-1.jpg",
    title: "Mountain Vista",
    category: "Landscape",
  },
  {
    id: 2,
    src: "/gallery-photo-2.jpg",
    title: "Urban Shadows",
    category: "Urban",
  },
  {
    id: 3,
    src: "/gallery-photo-3.jpg",
    title: "Golden Hour",
    category: "Landscape",
  },
  {
    id: 4,
    src: "/gallery-photo-4.jpg",
    title: "Motion",
    category: "Abstract",
  },
  {
    id: 5,
    src: "/gallery-photo-5.jpg",
    title: "Reflection",
    category: "Nature",
  },
  {
    id: 6,
    src: "/gallery-photo-6.jpg",
    title: "Night Lights",
    category: "Urban",
  },
]

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<(typeof galleryImages)[0] | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  const openLightbox = (image: (typeof galleryImages)[0]) => {
    setSelectedImage(image)
    setCurrentIndex(galleryImages.findIndex((img) => img.id === image.id))
  }

  const closeLightbox = () => {
    setSelectedImage(null)
  }

  const goToPrevious = () => {
    const newIndex = currentIndex === 0 ? galleryImages.length - 1 : currentIndex - 1
    setCurrentIndex(newIndex)
    setSelectedImage(galleryImages[newIndex])
  }

  const goToNext = () => {
    const newIndex = currentIndex === galleryImages.length - 1 ? 0 : currentIndex + 1
    setCurrentIndex(newIndex)
    setSelectedImage(galleryImages[newIndex])
  }

  const handleKeyDown = (e: KeyboardEvent) => {
    if (!selectedImage) return
    if (e.key === "ArrowLeft") goToPrevious()
    if (e.key === "ArrowRight") goToNext()
    if (e.key === "Escape") closeLightbox()
  }

  return (
    <section id="gallery" className="min-h-screen bg-background py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <motion.div
          className="mt-12 pt-8 border-t border-border"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
        </motion.div>
        <p>
          
        </p>
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl font-light tracking-tight mb-4">Gallery</h2>
          <p className="text-muted-foreground font-light tracking-wide">A curated collection of moments and stories</p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {galleryImages.map((image, idx) => (
            <motion.div
              key={image.id}
              className="group relative h-80 overflow-hidden cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              onClick={() => openLightbox(image)}
            >
              {/* Image Container */}
              <div className="relative w-full h-full overflow-hidden bg-secondary">
                <Image
                  src={image.src || "/placeholder.svg"}
                  alt={image.title}
                  fill
                  className="object-cover transition-all duration-500 group-hover:scale-110"
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/0 transition-colors duration-300" />
              </div>

              {/* Image Info */}
              <div className="absolute inset-0 flex flex-col items-end justify-end p-6 text-right">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                 
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onKeyDown={handleKeyDown}
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
          >
            {/* Close Button */}
            <motion.button
              className="absolute top-4 right-4 p-2 text-primary hover:bg-secondary/20 rounded transition-colors duration-300"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <X className="w-6 h-6" />
            </motion.button>

            {/* Image Content */}
            <motion.div
              className="relative w-full max-w-5xl"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full aspect-video bg-black/80 rounded-sm overflow-hidden flex items-center justify-center">
                <img
                  src={selectedImage.src || "/placeholder.svg"}
                  alt={selectedImage.title}
                  className="max-w-full max-h-full object-contain"
                  style={{ filter: "none" }}
                />
              </div>

              {/* Image Title */}
              <div className="mt-6 text-center">
                </div>
            </motion.div>

            {/* Navigation Arrows */}
            <motion.button
              className="absolute left-4 p-2 text-primary hover:bg-secondary/20 rounded transition-colors duration-300"
              onClick={(e) => {
                e.stopPropagation()
                goToPrevious()
              }}
              aria-label="Previous image"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ChevronLeft className="w-8 h-8" />
            </motion.button>

            <motion.button
              className="absolute right-4 p-2 text-primary hover:bg-secondary/20 rounded transition-colors duration-300"
              onClick={(e) => {
                e.stopPropagation()
                goToNext()
              }}
              aria-label="Next image"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ChevronRight className="w-8 h-8" />
            </motion.button>

            {/* Counter */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-sm font-light text-muted-foreground">
              {currentIndex + 1} / {galleryImages.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
