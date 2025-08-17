import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, ShoppingCart, Plus } from 'lucide-react'
import { db } from '../../services/supabase'
import { useCart } from '../../hooks/useCart'
import { formatCurrency } from '../../utils/currency'

const ShopPreview = () => {
  const [products, setProducts] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const { addItem } = useCart()

  // Sample products if database is not available
  const sampleProducts = [
    { id: 1, name: 'Premium Rice 5kg', retail_price: 12500.00, wholesale_price: 10000.00, category: 'Groceries', images: [] },
    { id: 2, name: 'Fresh Tomatoes 1kg', retail_price: 4000.00, wholesale_price: 3000.00, category: 'Groceries', images: [] },
    { id: 3, name: 'Coca Cola 500ml', retail_price: 1500.00, wholesale_price: 1250.00, category: 'Beverages', images: [] },
    { id: 4, name: 'Bread Loaf', retail_price: 2250.00, wholesale_price: 1750.00, category: 'Bakery', images: [] },
    { id: 5, name: 'Chicken 1kg', retail_price: 7500.00, wholesale_price: 6000.00, category: 'Meat', images: [] },
    { id: 6, name: 'Milk 1L', retail_price: 2500.00, wholesale_price: 2000.00, category: 'Dairy', images: [] }
  ]

  useEffect(() => {
    loadProducts()
  }, [])

  useEffect(() => {
    if (products.length === 0) return
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 3) % products.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [products.length])

  const loadProducts = async () => {
    try {
      const { data, error } = await db.getProducts()
      if (error || !data || data.length === 0) {
        setProducts(sampleProducts)
      } else {
        setProducts(data.slice(0, 12))
      }
    } catch (error) {
      setProducts(sampleProducts)
    }
  }

  const nextSlide = () => {
    setCurrentIndex(prev => (prev + 3) % products.length)
  }

  const prevSlide = () => {
    setCurrentIndex(prev => (prev - 3 + products.length) % products.length)
  }

  const getVisibleProducts = () => {
    if (products.length === 0) return []
    const visible = []
    for (let i = 0; i < 3; i++) {
      visible.push(products[(currentIndex + i) % products.length])
    }
    return visible
  }

  if (products.length === 0) return null

  return (
    <div className="w-full max-w-7xl mx-auto px-6 lg:px-8">
      <div className="text-center mb-12">
        <h3 className="text-3xl md:text-4xl font-display font-bold hero-text mb-4">
          Featured Products
        </h3>
        <p className="text-lg hero-text">
          Discover our premium selection
        </p>
      </div>

      <div className="relative">
        {/* Navigation Buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/20 dark:bg-black/20 backdrop-blur-xl rounded-2xl flex items-center justify-center hover:bg-white/30 dark:hover:bg-black/30 transition-all duration-300 hover:scale-110"
        >
          <ChevronLeft size={20} className="text-primary-700 dark:text-primary-300" />
        </button>
        
        <button
          onClick={nextSlide}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/20 dark:bg-black/20 backdrop-blur-xl rounded-2xl flex items-center justify-center hover:bg-white/30 dark:hover:bg-black/30 transition-all duration-300 hover:scale-110"
        >
          <ChevronRight size={20} className="text-primary-700 dark:text-primary-300" />
        </button>

        {/* Products Grid */}
        <div className="overflow-hidden mx-12">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {getVisibleProducts().map((product, index) => (
              <motion.div
                key={`${product.id}-${currentIndex}-${index}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                className="group cursor-pointer"
              >
                <Link to="/shop" className="block">
                  <div className="glass-panel p-6 hover:scale-105 transition-all duration-300 group-hover:shadow-2xl">
                    {/* Product Image */}
                    <div className="w-full h-48 bg-gradient-to-br from-accent-100 to-electric-100 dark:from-accent-900/20 dark:to-electric-900/20 rounded-2xl mb-4 flex items-center justify-center group-hover:from-accent-200 group-hover:to-electric-200 dark:group-hover:from-accent-800/30 dark:group-hover:to-electric-800/30 transition-all duration-300 overflow-hidden">
                      {product.images && product.images.length > 0 ? (
                        <img 
                          src={product.images[0]} 
                          alt={product.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.style.display = 'none'
                            e.target.nextSibling.style.display = 'flex'
                          }}
                        />
                      ) : null}
                      <div className={`w-full h-full flex items-center justify-center ${product.images && product.images.length > 0 ? 'hidden' : ''}`}>
                        <ShoppingCart size={48} className="text-accent-500 opacity-50" />
                      </div>
                    </div>
                    
                    {/* Product Info */}
                    <div className="space-y-3">
                      <h4 className="font-semibold text-lg hero-text transition-colors">
                        {product.name}
                      </h4>
                      
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <p className="text-sm hero-text">
                            Retail: <span className="font-semibold hero-text">{formatCurrency(product.retail_price)}</span>
                          </p>
                          <p className="text-sm hero-text">
                            Wholesale: <span className="font-semibold hero-text">{formatCurrency(product.wholesale_price)}</span>
                          </p>
                        </div>
                        
                        <button
                          onClick={(e) => {
                            e.preventDefault()
                            addItem(product, 1, 'retail')
                          }}
                          className="w-10 h-10 bg-gradient-to-r from-accent-500 to-electric-500 rounded-xl flex items-center justify-center text-white hover:scale-110 transition-transform duration-200 opacity-0 group-hover:opacity-100"
                        >
                          <Plus size={20} />
                        </button>
                      </div>
                      
                      <div className="text-xs text-primary-500 dark:text-primary-500 bg-primary-100 dark:bg-primary-800 px-3 py-1 rounded-full w-fit">
                        {product.category}
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-8 space-x-2">
          {Array.from({ length: Math.ceil(products.length / 3) }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index * 3)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                Math.floor(currentIndex / 3) === index
                  ? 'bg-accent-500 scale-125'
                  : 'bg-primary-300 dark:bg-primary-600 hover:bg-accent-400'
              }`}
            />
          ))}
        </div>

        {/* View All Link */}
        <div className="text-center mt-8">
          <Link
            to="/shop"
            className="inline-flex items-center hero-text font-semibold transition-colors group"
          >
            View All Products
            <ChevronRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ShopPreview