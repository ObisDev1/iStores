import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, Tv, Users } from 'lucide-react'

const MatchSchedule = () => {
  const [selectedDate, setSelectedDate] = useState('today')

  const matches = [
    {
      id: 1,
      homeTeam: 'Manchester United',
      awayTeam: 'Liverpool',
      date: '2024-01-15',
      time: '16:30',
      competition: 'Premier League',
      status: 'upcoming',
      homeScore: null,
      awayScore: null
    },
    {
      id: 2,
      homeTeam: 'Arsenal',
      awayTeam: 'Chelsea',
      date: '2024-01-15',
      time: '19:00',
      competition: 'Premier League',
      status: 'upcoming',
      homeScore: null,
      awayScore: null
    },
    {
      id: 3,
      homeTeam: 'Manchester City',
      awayTeam: 'Tottenham',
      date: '2024-01-14',
      time: '17:30',
      competition: 'Premier League',
      status: 'finished',
      homeScore: 2,
      awayScore: 1
    },
    {
      id: 4,
      homeTeam: 'Newcastle',
      awayTeam: 'Brighton',
      date: '2024-01-16',
      time: '15:00',
      competition: 'Premier League',
      status: 'upcoming',
      homeScore: null,
      awayScore: null
    }
  ]

  const getMatchesByDate = () => {
    const today = new Date().toISOString().split('T')[0]
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0]
    
    switch (selectedDate) {
      case 'today':
        return matches.filter(match => match.date === today)
      case 'tomorrow':
        return matches.filter(match => match.date === tomorrow)
      case 'week':
        return matches
      default:
        return matches
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'live':
        return 'bg-red-500 text-white'
      case 'upcoming':
        return 'bg-blue-500 text-white'
      case 'finished':
        return 'bg-green-500 text-white'
      default:
        return 'bg-gray-500 text-white'
    }
  }

  return (
    <div className="space-y-6">
      {/* Date Filter */}
      <div className="flex justify-center">
        <div className="glass-panel p-2 flex gap-2">
          {[
            { id: 'today', label: 'Today' },
            { id: 'tomorrow', label: 'Tomorrow' },
            { id: 'week', label: 'This Week' }
          ].map((filter) => (
            <button
              key={filter.id}
              onClick={() => setSelectedDate(filter.id)}
              className={`px-4 py-2 rounded-xl transition-all ${
                selectedDate === filter.id
                  ? 'bg-accent-500 text-white'
                  : 'text-primary-700 dark:text-primary-300 hover:bg-white/20 dark:hover:bg-black/20'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Matches List */}
      <div className="space-y-4">
        {getMatchesByDate().map((match, index) => (
          <motion.div
            key={match.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-panel p-6 hover:scale-[1.02] transition-all duration-300"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(match.status)}`}>
                    {match.status.toUpperCase()}
                  </span>
                  <span className="text-sm text-primary-600 dark:text-primary-400">
                    {match.competition}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-8">
                    <div className="text-center">
                      <div className="font-semibold text-primary-900 dark:text-primary-100">
                        {match.homeTeam}
                      </div>
                      {match.status === 'finished' && (
                        <div className="text-2xl font-bold text-accent-600 dark:text-accent-400">
                          {match.homeScore}
                        </div>
                      )}
                    </div>
                    
                    <div className="text-center">
                      <div className="text-primary-500 font-medium">VS</div>
                      {match.status === 'finished' && (
                        <div className="text-lg font-semibold text-primary-600 dark:text-primary-400">
                          {match.homeScore} - {match.awayScore}
                        </div>
                      )}
                    </div>
                    
                    <div className="text-center">
                      <div className="font-semibold text-primary-900 dark:text-primary-100">
                        {match.awayTeam}
                      </div>
                      {match.status === 'finished' && (
                        <div className="text-2xl font-bold text-accent-600 dark:text-accent-400">
                          {match.awayScore}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="flex items-center gap-2 text-sm text-primary-600 dark:text-primary-400 mb-1">
                      <Calendar size={16} />
                      {new Date(match.date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-primary-600 dark:text-primary-400">
                      <Clock size={16} />
                      {match.time}
                    </div>
                  </div>
                </div>
              </div>
              
              {match.status === 'upcoming' && (
                <div className="ml-6">
                  <button className="btn-primary px-4 py-2 text-sm flex items-center gap-2">
                    <Tv size={16} />
                    Watch Live
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {getMatchesByDate().length === 0 && (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">⚽</div>
          <h3 className="text-2xl font-bold text-primary-700 dark:text-primary-300 mb-2">
            No matches scheduled
          </h3>
          <p className="text-primary-500">Check back later for upcoming matches</p>
        </div>
      )}
    </div>
  )
}

export default MatchSchedule