import React from 'react'
import { motion } from 'framer-motion'
import ProductCard from './ProductCard'

const ProductGrid = ({ products, loading, viewMode }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="glass-panel p-6 animate-pulse">
            <div className="w-full h-48 bg-primary-200 dark:bg-primary-700 rounded-2xl mb-4"></div>
            <div className="h-4 bg-primary-200 dark:bg-primary-700 rounded mb-2"></div>
            <div className="h-4 bg-primary-200 dark:bg-primary-700 rounded w-2/3"></div>
          </div>
        ))}
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">🛒</div>
        <h3 className="text-2xl font-bold text-primary-700 dark:text-primary-300 mb-2">
          No products found
        </h3>
        <p className="text-primary-500">Try adjusting your search or filters</p>
      </div>
    )
  }

  const gridClass = viewMode === 'grid' 
    ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
    : 'space-y-4'

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={gridClass}
    >
      {products.map((product, index) => (
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <ProductCard product={product} viewMode={viewMode} />
        </motion.div>
      ))}
    </motion.div>
  )
}

export default ProductGrid