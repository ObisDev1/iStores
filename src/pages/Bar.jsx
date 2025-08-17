import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { formatCurrency } from '../utils/currency'
import { db } from '../services/supabase'

const Bar = () => {
  const [drinks, setDrinks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDrinks()
  }, [])

  const loadDrinks = async () => {
    try {
      const { data, error } = await db.getBarDrinks()
      if (error) {
        console.error('Error loading drinks:', error)
      } else {
        setDrinks(data || [])
      }
    } catch (error) {
      console.error('Error loading drinks:', error)
    } finally {
      setLoading(false)
    }
  }

  const DrinkItem = ({ drink, delay = 0 }) => (
    <Link to={`/bar/${drink.id}`}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.6 }}
        className="text-center group cursor-pointer"
      >
      <div className="relative mb-4 overflow-hidden rounded-2xl bg-gradient-to-br from-gold-100 to-amber-100 dark:from-gold-900/20 dark:to-amber-900/20 aspect-[3/4] group-hover:scale-105 transition-transform duration-500">
        <img
          src={drink.images && drink.images[0] ? drink.images[0] : 'https://example.com/default-drink.jpg'}
          alt={drink.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.style.display = 'none'
            e.target.nextSibling.style.display = 'flex'
          }}
        />
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gold-100 to-amber-100 dark:from-gold-900/20 dark:to-amber-900/20" style={{display: 'none'}}>
          <div className="text-6xl opacity-30">🥃</div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      <h3 className="text-lg font-bold text-primary-900 dark:text-primary-100 mb-2 group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors">
        {drink.name}
      </h3>
      <p className="text-xl font-bold text-gold-600 dark:text-gold-400">
        {formatCurrency(drink.price)}
      </p>
      </motion.div>
    </Link>
  )

  return (
    <div className="min-h-screen pt-32 pb-16 bg-gradient-to-br from-primary-900 via-primary-800 to-gold-900 dark:from-primary-950 dark:via-primary-900 dark:to-gold-950">
      <div className="absolute inset-0 opacity-10">
        <div className="w-full h-full" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23fbbf24' fill-opacity='0.1'%3E%3Cpath d='M30 30c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20zm0 0c0 11.046 8.954 20 20 20s20-8.954 20-20-8.954-20-20-20-20 8.954-20 20z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-bold bg-gradient-to-r from-gold-400 via-gold-300 to-amber-400 bg-clip-text text-transparent mb-6">
            Royal Bar
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-gold-400 to-amber-400 mx-auto mb-6"></div>
          <p className="text-base sm:text-lg md:text-xl text-gold-200 max-w-3xl mx-auto font-medium px-4">
            Indulge in the finest selection of premium spirits and champagnes
          </p>
        </motion.div>

        {/* Loading State */}
        {loading ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4 text-gold-400">🥃</div>
            <p className="text-gold-300 text-xl">Loading premium collection...</p>
          </div>
        ) : (
          /* Drinks Layout */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-8 gap-4 sm:gap-6 lg:gap-8 max-w-6xl mx-auto">
          {/* Row 1: 3-2-3 */}
          <div className="col-span-3 space-y-8">
            <DrinkItem drink={drinks[0]} delay={0.1} />
            <DrinkItem drink={drinks[1]} delay={0.2} />
            <DrinkItem drink={drinks[2]} delay={0.3} />
          </div>
          
          <div className="col-span-2 space-y-8 pt-16">
            <DrinkItem drink={drinks[3]} delay={0.4} />
            <DrinkItem drink={drinks[4]} delay={0.5} />
          </div>
          
          <div className="col-span-3 space-y-8">
            <DrinkItem drink={drinks[5]} delay={0.6} />
            <DrinkItem drink={drinks[6]} delay={0.7} />
            <DrinkItem drink={drinks[7]} delay={0.8} />
          </div>

          {/* Row 2: 2-3-2 */}
          <div className="col-span-2 space-y-8 pt-8">
            <DrinkItem drink={drinks[8]} delay={0.9} />
            <DrinkItem drink={drinks[9]} delay={1.0} />
          </div>
          
          <div className="col-span-4 space-y-8">
            <DrinkItem drink={drinks[10]} delay={1.1} />
            <DrinkItem drink={drinks[11]} delay={1.2} />
            <DrinkItem drink={drinks[12]} delay={1.3} />
          </div>
          
          <div className="col-span-2 space-y-8 pt-8">
            {drinks[13] && <DrinkItem drink={drinks[13]} delay={1.4} />}
            {drinks[14] && <DrinkItem drink={drinks[14]} delay={1.5} />}
          </div>
          </div>
        )}

        {/* Bottom Decoration */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="text-center mt-20"
        >
          <div className="inline-flex items-center gap-4 text-gold-400">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-gold-400"></div>
            <div className="text-2xl">👑</div>
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-gold-400"></div>
          </div>
          <p className="text-gold-300 mt-4 font-medium">
            Experience luxury in every sip
          </p>
        </motion.div>
      </div>
    </div>
  )
}

export default Bar