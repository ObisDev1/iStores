import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Trophy, Calendar, Clock, Users, Zap, Star } from 'lucide-react'

const GameAnnouncements = () => {
  const [announcements, setAnnouncements] = useState([])

  const sampleAnnouncements = [
    {
      id: 1,
      title: 'Premier League Final Showdown!',
      content: 'Join us for the epic Manchester United vs Liverpool match this Sunday at 4:30 PM. Big screen, surround sound, and amazing atmosphere guaranteed!',
      type: 'match',
      priority: 'high',
      date: '2024-01-15',
      time: '16:30',
      icon: '⚽'
    },
    {
      id: 2,
      title: 'Snooker Pool Tournament',
      content: 'Annual snooker competition starts next week. Register now for different categories: Singles, Doubles, and Team matches. Prizes for winners!',
      type: 'tournament',
      priority: 'medium',
      date: '2024-01-20',
      time: '10:00',
      icon: '🎱'
    },
    {
      id: 3,
      title: 'Tennis Championship Registration Open',
      content: 'Singles and doubles tennis tournament registration is now open. Entry fee: ₦5,000. Tournament starts February 1st.',
      type: 'tournament',
      priority: 'medium',
      date: '2024-02-01',
      time: '09:00',
      icon: '🎾'
    },
    {
      id: 4,
      title: 'Game Room Upgrade Complete!',
      content: 'New PlayStation 5 and Xbox Series X now available! Also added VR gaming setup and new board games collection.',
      type: 'facility',
      priority: 'low',
      date: '2024-01-12',
      time: '12:00',
      icon: '🎮'
    },
    {
      id: 5,
      title: 'Champions League Quarter Finals',
      content: 'Watch all Champions League quarter-final matches live! Special viewing packages available with snacks and drinks.',
      type: 'match',
      priority: 'high',
      date: '2024-01-18',
      time: '20:00',
      icon: '🏆'
    }
  ]

  useEffect(() => {
    setAnnouncements(sampleAnnouncements)
  }, [])

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 dark:bg-red-900/20 border-red-300 dark:border-red-700'
      case 'medium':
        return 'bg-yellow-100 dark:bg-yellow-900/20 border-yellow-300 dark:border-yellow-700'
      case 'low':
        return 'bg-green-100 dark:bg-green-900/20 border-green-300 dark:border-green-700'
      default:
        return 'bg-primary-100 dark:bg-primary-800 border-primary-300 dark:border-primary-700'
    }
  }

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high':
        return <Zap className="text-red-500" size={16} />
      case 'medium':
        return <Star className="text-yellow-500" size={16} />
      case 'low':
        return <Trophy className="text-green-500" size={16} />
      default:
        return <Trophy className="text-primary-500" size={16} />
    }
  }

  const getTypeColor = (type) => {
    switch (type) {
      case 'match':
        return 'bg-blue-500 text-white'
      case 'tournament':
        return 'bg-purple-500 text-white'
      case 'facility':
        return 'bg-orange-500 text-white'
      default:
        return 'bg-gray-500 text-white'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-primary-900 dark:text-primary-100 mb-2">
          Latest Game Updates
        </h2>
        <p className="text-primary-600 dark:text-primary-400">
          Stay updated with matches, tournaments, and facility news
        </p>
      </div>

      {/* Announcements List */}
      <div className="space-y-4">
        {announcements.map((announcement, index) => (
          <motion.div
            key={announcement.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`glass-panel p-6 border-l-4 ${getPriorityColor(announcement.priority)} hover:scale-[1.02] transition-all duration-300`}
          >
            <div className="flex items-start gap-4">
              <div className="text-4xl">{announcement.icon}</div>
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-bold text-primary-900 dark:text-primary-100">
                    {announcement.title}
                  </h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getTypeColor(announcement.type)}`}>
                    {announcement.type.toUpperCase()}
                  </span>
                  {getPriorityIcon(announcement.priority)}
                </div>
                
                <p className="text-primary-700 dark:text-primary-300 mb-4 leading-relaxed">
                  {announcement.content}
                </p>
                
                <div className="flex items-center gap-6 text-sm text-primary-500">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    {new Date(announcement.date).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={16} />
                    {announcement.time}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Live Updates Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-6 bg-gradient-to-r from-accent-500/10 to-electric-500/10 border border-accent-300 dark:border-accent-700"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <span className="font-semibold text-primary-900 dark:text-primary-100">
              Live Updates
            </span>
          </div>
          <div className="text-sm text-primary-600 dark:text-primary-400">
            Updates every 5 minutes
          </div>
        </div>
        <p className="text-primary-700 dark:text-primary-300 mt-2">
          Follow our recreation center for real-time match scores, tournament results, and facility updates.
        </p>
      </motion.div>
    </div>
  )
}

export default GameAnnouncements