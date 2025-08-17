import React, { useState, useEffect } from 'react'
import { X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { db } from '../../services/supabase'

const AnnouncementBar = () => {
  const [announcements, setAnnouncements] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(true)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadAnnouncements()
  }, [])

  useEffect(() => {
    if (announcements.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % announcements.length)
      }, 5000)
      return () => clearInterval(interval)
    }
  }, [announcements.length])

  const loadAnnouncements = async () => {
    try {
      const { data, error } = await db.getAnnouncements()
      console.log('Announcements data:', data, 'Error:', error)
      if (error) {
        console.error('Supabase error:', error)
        setAnnouncements([])
      } else {
        setAnnouncements(data || [])
      }
    } catch (error) {
      console.error('Fetch error:', error)
      setAnnouncements([])
    } finally {
      setIsLoading(false)
    }
  }

  const nextAnnouncement = () => {
    setCurrentIndex((prev) => (prev + 1) % announcements.length)
  }

  const prevAnnouncement = () => {
    setCurrentIndex((prev) => (prev - 1 + announcements.length) % announcements.length)
  }

  console.log('Render check:', { isVisible, isLoading, announcementsLength: announcements.length })
  
  if (isLoading) {
    return null
  }

  if (announcements.length === 0) {
    return (
      <div className="bg-orange-500 text-white py-2 text-center text-sm">
        No announcements found - Check console for errors
      </div>
    )
  }

  const currentAnnouncement = announcements[currentIndex]

  return (
    <div className="fixed top-0 left-0 right-0 z-50 overflow-hidden bg-gradient-to-r from-orange-600 via-gold-600 to-amber-500">
        {/* Animated background pattern */}
        <div className="absolute inset-0">
          <motion.div
            animate={{ x: [-100, 100] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm10 0c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z'/%3E%3C/g%3E%3C/svg%3E")`
            }}
          />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            {/* Navigation arrows */}
            {announcements.length > 1 && (
              <button
                onClick={prevAnnouncement}
                className="p-2 rounded-xl bg-white/20 backdrop-blur-xl hover:bg-white/30 transition-all duration-300 hover:scale-110"
              >
                <ChevronLeft size={18} className="text-white" />
              </button>
            )}

            {/* Announcement content */}
            <div className="flex-1 text-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.9 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="flex items-center justify-center space-x-3"
                >
                  <div className="flex items-center space-x-2">
                    <Sparkles className="text-neon-300" size={20} />
                    <span className="text-white font-bold text-sm bg-white/20 backdrop-blur-xl px-3 py-1 rounded-full">
                      {currentAnnouncement.announcement_type === 'match' && '⚽ MATCH'}
                      {currentAnnouncement.announcement_type === 'event' && '🎉 EVENT'}
                      {currentAnnouncement.announcement_type === 'general' && '📢 NEWS'}
                    </span>
                  </div>
                  
                  <span className="text-white font-semibold text-sm md:text-base">
                    {currentAnnouncement.title}
                  </span>
                  
                  {currentAnnouncement.content && (
                    <span className="text-white/80 text-sm hidden sm:inline max-w-md truncate">
                      - {currentAnnouncement.content}
                    </span>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="flex items-center space-x-3">
              {announcements.length > 1 && (
                <>
                  <button
                    onClick={nextAnnouncement}
                    className="p-2 rounded-xl bg-white/20 backdrop-blur-xl hover:bg-white/30 transition-all duration-300 hover:scale-110"
                  >
                    <ChevronRight size={18} className="text-white" />
                  </button>
                  
                  {/* Dots indicator */}
                  <div className="flex space-x-2">
                    {announcements.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          index === currentIndex 
                            ? 'bg-white scale-125' 
                            : 'bg-white/40 hover:bg-white/60'
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
              
              <button
                onClick={() => setIsVisible(false)}
                className="p-2 rounded-xl bg-white/20 backdrop-blur-xl hover:bg-white/30 transition-all duration-300 hover:scale-110"
              >
                <X size={18} className="text-white" />
              </button>
            </div>
          </div>
        </div>
    </div>
  )
}

export default AnnouncementBar