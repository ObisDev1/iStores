import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Package } from 'lucide-react'

const ImageGallery = ({ images, productName }) => {
  const [selectedImage, setSelectedImage] = useState(0)

  if (!images || images.length === 0) {
    return (
      <div className="w-full h-96 bg-gradient-to-br from-accent-100 to-electric-100 dark:from-accent-900/20 dark:to-electric-900/20 rounded-3xl flex items-center justify-center">
        <Package size={80} className="text-accent-500 opacity-50" />
      </div>
    )
  }

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setSelectedImage((prev) => (prev - 1 + images.length) % images.length)
  }

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="relative w-full h-96 bg-gradient-to-br from-accent-100 to-electric-100 dark:from-accent-900/20 dark:to-electric-900/20 rounded-3xl overflow-hidden">
        <motion.img
          key={selectedImage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          src={images[selectedImage]}
          alt={`${productName} - Image ${selectedImage + 1}`}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.style.display = 'none'
            e.target.nextSibling.style.display = 'flex'
          }}
        />
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-accent-100 to-electric-100 dark:from-accent-900/20 dark:to-electric-900/20" style={{display: 'none'}}>
          <Package size={80} className="text-accent-500 opacity-50" />
        </div>

        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 dark:bg-black/20 backdrop-blur-xl rounded-2xl flex items-center justify-center hover:bg-white/30 dark:hover:bg-black/30 transition-all"
            >
              <ChevronLeft size={24} className="text-white" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 dark:bg-black/20 backdrop-blur-xl rounded-2xl flex items-center justify-center hover:bg-white/30 dark:hover:bg-black/30 transition-all"
            >
              <ChevronRight size={24} className="text-white" />
            </button>
          </>
        )}

        {/* Image Counter */}
        {images.length > 1 && (
          <div className="absolute bottom-4 right-4 px-3 py-1 bg-black/50 backdrop-blur-xl rounded-full text-white text-sm">
            {selectedImage + 1} / {images.length}
          </div>
        )}
      </div>

      {/* Thumbnail Gallery */}
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index)}
              className={`flex-shrink-0 w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all ${
                selectedImage === index
                  ? 'border-accent-500 scale-105'
                  : 'border-primary-200 dark:border-primary-700 hover:border-accent-300'
              }`}
            >
              <img
                src={image}
                alt={`${productName} thumbnail ${index + 1}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none'
                  e.target.nextSibling.style.display = 'flex'
                }}
              />
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-accent-100 to-electric-100 dark:from-accent-900/20 dark:to-electric-900/20" style={{display: 'none'}}>
                <Package size={16} className="text-accent-500 opacity-50" />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default ImageGallery