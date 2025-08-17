import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Search, Filter, Grid, List } from 'lucide-react'
import ProductGrid from '../components/product/ProductGrid'
import ProductFilters from '../components/product/ProductFilters'
import { db } from '../services/supabase'

const Store = () => {
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [priceRange, setPriceRange] = useState([100, 500000])
  const [viewMode, setViewMode] = useState('grid')
  const [showFilters, setShowFilters] = useState(false)

  const sampleProducts = [
    { id: 1, name: 'Premium Rice 5kg', retail_price: 12500.00, wholesale_price: 10000.00, category: 'Groceries', images: [], stock_quantity: 50 },
    { id: 2, name: 'Fresh Tomatoes 1kg', retail_price: 4000.00, wholesale_price: 3000.00, category: 'Groceries', images: [], stock_quantity: 30 },
    { id: 3, name: 'Coca Cola 500ml', retail_price: 1500.00, wholesale_price: 1250.00, category: 'Beverages', images: [], stock_quantity: 100 },
    { id: 4, name: 'Bread Loaf', retail_price: 2250.00, wholesale_price: 1750.00, category: 'Bakery', images: [], stock_quantity: 25 },
    { id: 5, name: 'Chicken 1kg', retail_price: 7500.00, wholesale_price: 6000.00, category: 'Meat', images: [], stock_quantity: 20 },
    { id: 6, name: 'Milk 1L', retail_price: 2500.00, wholesale_price: 2000.00, category: 'Dairy', images: [], stock_quantity: 40 },
    { id: 7, name: 'Eggs (12 pack)', retail_price: 3000.00, wholesale_price: 2500.00, category: 'Dairy', images: [], stock_quantity: 35 },
    { id: 8, name: 'Cooking Oil 1L', retail_price: 6000.00, wholesale_price: 5000.00, category: 'Groceries', images: [], stock_quantity: 15 }
  ]

  useEffect(() => {
    loadProducts()
  }, [])

  useEffect(() => {
    filterProducts()
  }, [products, searchTerm, selectedCategory, priceRange])

  const loadProducts = async () => {
    try {
      const { data, error } = await db.getProducts()
      if (error || !data || data.length === 0) {
        setProducts(sampleProducts)
      } else {
        setProducts(data)
      }
    } catch (error) {
      setProducts(sampleProducts)
    } finally {
      setLoading(false)
    }
  }

  const filterProducts = () => {
    let filtered = products

    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory)
    }

    filtered = filtered.filter(product =>
      product.retail_price >= priceRange[0] && product.retail_price <= priceRange[1]
    )

    setFilteredProducts(filtered)
  }

  const categories = ['all', ...new Set(products.map(p => p.category))]

  return (
    <div className="min-h-screen pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-display font-bold bg-gradient-to-r from-primary-900 to-accent-600 dark:from-primary-100 dark:to-accent-400 bg-clip-text text-transparent mb-6">
            Our Store
          </h1>
          <p className="text-xl text-primary-600 dark:text-primary-400 max-w-3xl mx-auto">
            Premium quality products at wholesale and retail prices
          </p>
        </motion.div>

        {/* Search and Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col md:flex-row gap-4 mb-8"
        >
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-primary-400" size={20} />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-12"
            />
          </div>

          {/* Controls */}
          <div className="flex gap-3">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="btn-primary px-6 py-3 flex items-center gap-2"
            >
              <Filter size={20} />
              Filters
            </button>
            
            <div className="flex bg-white/20 dark:bg-black/20 backdrop-blur-xl rounded-2xl p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-3 rounded-xl transition-all ${viewMode === 'grid' ? 'bg-white/30 dark:bg-black/30' : ''}`}
              >
                <Grid size={20} className="text-primary-700 dark:text-primary-300" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-3 rounded-xl transition-all ${viewMode === 'list' ? 'bg-white/30 dark:bg-black/30' : ''}`}
              >
                <List size={20} className="text-primary-700 dark:text-primary-300" />
              </button>
            </div>
          </div>
        </motion.div>

        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <ProductFilters
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            priceRange={priceRange}
            onPriceRangeChange={setPriceRange}
            showFilters={showFilters}
            onClose={() => setShowFilters(false)}
          />

          {/* Products */}
          <div className="flex-1">
            <ProductGrid
              products={filteredProducts}
              loading={loading}
              viewMode={viewMode}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Store