import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, Users, Trophy, Gamepad2, Tv } from 'lucide-react'
import ActivityBooking from '../components/recreation/ActivityBooking'
import MatchSchedule from '../components/recreation/MatchSchedule'
import GameAnnouncements from '../components/recreation/GameAnnouncements'

const Recreation = () => {
  const [activeTab, setActiveTab] = useState('activities')

  const activities = [
    {
      id: 1,
      name: 'Snooker Pool',
      icon: '🎱',
      description: 'Professional snooker table with premium cues and balls',
      price: 2500,
      duration: '2 hours',
      available: true
    },
    {
      id: 2,
      name: 'Tennis Court',
      icon: '🎾',
      description: 'Professional tennis court with equipment provided',
      price: 3000,
      duration: '1 hour',
      available: true
    },
    {
      id: 3,
      name: 'Premier League Viewing',
      icon: '⚽',
      description: 'Watch live Premier League matches on big screen',
      price: 1500,
      duration: '90 minutes',
      available: true
    },
    {
      id: 4,
      name: 'Game Room',
      icon: '🎮',
      description: 'PlayStation, Xbox, and board games available',
      price: 2000,
      duration: '2 hours',
      available: true
    }
  ]

  const tabs = [
    { id: 'activities', label: 'Activities', icon: Gamepad2 },
    { id: 'schedule', label: 'Match Schedule', icon: Calendar },
    { id: 'announcements', label: 'Game Updates', icon: Trophy }
  ]

  return (
    <div className="min-h-screen pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-display font-bold bg-gradient-to-r from-primary-900 to-accent-600 dark:from-primary-100 dark:to-accent-400 bg-clip-text text-transparent mb-6">
            Recreation Center
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-primary-600 dark:text-primary-400 max-w-3xl mx-auto px-4">
            Enjoy premium recreational facilities and live sports entertainment
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex justify-center mb-12"
        >
          <div className="glass-panel p-2 flex gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-2xl transition-all ${
                  activeTab === tab.id
                    ? 'bg-accent-500 text-white shadow-lg'
                    : 'text-primary-700 dark:text-primary-300 hover:bg-white/20 dark:hover:bg-black/20'
                }`}
              >
                <tab.icon size={20} />
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'activities' && (
            <div className="space-y-8">
              {/* Activities Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {activities.map((activity, index) => (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="glass-panel p-6 hover:scale-105 transition-all duration-300 group"
                  >
                    <div className="text-center">
                      <div className="text-4xl mb-4">{activity.icon}</div>
                      <h3 className="text-xl font-bold text-primary-900 dark:text-primary-100 mb-2">
                        {activity.name}
                      </h3>
                      <p className="text-sm text-primary-600 dark:text-primary-400 mb-4">
                        {activity.description}
                      </p>
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center justify-center gap-2 text-sm text-primary-500">
                          <Clock size={16} />
                          {activity.duration}
                        </div>
                        <div className="text-2xl font-bold text-accent-600 dark:text-accent-400">
                          ₦{activity.price.toLocaleString()}
                        </div>
                      </div>
                      <button className="w-full btn-primary py-2 text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                        Book Now
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Booking Form */}
              <ActivityBooking activities={activities} />
            </div>
          )}

          {activeTab === 'schedule' && <MatchSchedule />}
          {activeTab === 'announcements' && <GameAnnouncements />}
        </motion.div>
      </div>
    </div>
  )
}

export default Recreation