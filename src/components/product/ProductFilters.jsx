import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

const ProductFilters = ({
  categories,
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceRangeChange,
  showFilters,
  onClose
}) => {
  const FilterContent = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-primary-900 dark:text-primary-100 mb-4">
          Categories
        </h3>
        <div className="space-y-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`w-full text-left px-4 py-2 rounded-xl transition-all ${
                selectedCategory === category
                  ? 'bg-accent-500 text-white'
                  : 'bg-primary-100 dark:bg-primary-800 text-primary-700 dark:text-primary-300 hover:bg-primary-200 dark:hover:bg-primary-700'
              }`}
            >
              {category === 'all' ? 'All Categories' : category}
            </button>
          ))}
        </div>
      </div>
      
      <div>
        <h3 className="text-lg font-semibold text-primary-900 dark:text-primary-100 mb-4">
          Price Range
        </h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-primary-600 dark:text-primary-400 mb-2">
              Min Price: ₦{priceRange[0].toLocaleString()}
            </label>
            <input
              type="range"
              min="100"
              max="500000"
              step="1000"
              value={priceRange[0]}
              onChange={(e) => onPriceRangeChange([parseInt(e.target.value), priceRange[1]])}
              className="w-full"
            />
          </div>
          <div>
            <label className="block text-sm text-primary-600 dark:text-primary-400 mb-2">
              Max Price: ₦{priceRange[1].toLocaleString()}
            </label>
            <input
              type="range"
              min="100"
              max="500000"
              step="1000"
              value={priceRange[1]}
              onChange={(e) => onPriceRangeChange([priceRange[0], parseInt(e.target.value)])}
              className="w-full"
            />
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-80 flex-shrink-0">
        <div className="glass-panel p-6 sticky top-40">
          <FilterContent />
        </div>
      </div>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            onClick={onClose}
          >
            <motion.div
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              className="w-80 h-full bg-white dark:bg-primary-900 p-6 overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-primary-900 dark:text-primary-100">
                  Filters
                </h2>
                <button
                  onClick={onClose}
                  className="p-2 rounded-xl bg-primary-100 dark:bg-primary-800"
                >
                  <X size={20} />
                </button>
              </div>
              <FilterContent />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default ProductFilters