import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ShoppingCart, Plus, Minus, Package } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'
import { formatCurrency } from '../../utils/currency'
import toast from 'react-hot-toast'

const ProductCard = ({ product, viewMode = 'grid' }) => {
  const [priceType, setPriceType] = useState('retail')
  const [quantity, setQuantity] = useState(1)
  const { addItem } = useCart()

  const currentPrice = priceType === 'wholesale' ? product.wholesale_price : product.retail_price

  const handleAddToCart = () => {
    addItem(product, quantity, priceType)
    toast.success(`Added ${product.name} to cart`)
  }

  if (viewMode === 'list') {
    return (
      <div className="glass-panel p-6 flex gap-6 hover:scale-[1.02] transition-all duration-300">
        <div className="w-32 h-32 bg-gradient-to-br from-accent-100 to-electric-100 dark:from-accent-900/20 dark:to-electric-900/20 rounded-2xl flex items-center justify-center flex-shrink-0 overflow-hidden">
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
            <Package size={40} className="text-accent-500 opacity-50" />
          </div>
        </div>
        
        <div className="flex-1 flex justify-between items-center">
          <div>
            <h3 className="text-xl font-semibold text-primary-900 dark:text-primary-100 mb-2">
              {product.name}
            </h3>
            <div className="text-sm text-primary-600 dark:text-primary-400 mb-2">
              Category: {product.category}
            </div>
            <div className="text-sm text-primary-500 dark:text-primary-500">
              Stock: {product.stock_quantity} available
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="flex gap-2 mb-2">
                <button
                  onClick={() => setPriceType('retail')}
                  className={`px-3 py-1 rounded-lg text-sm transition-all ${
                    priceType === 'retail' 
                      ? 'bg-accent-500 text-white' 
                      : 'bg-primary-200 dark:bg-primary-700 text-primary-700 dark:text-primary-300'
                  }`}
                >
                  Retail: {formatCurrency(product.retail_price)}
                </button>
                <button
                  onClick={() => setPriceType('wholesale')}
                  className={`px-3 py-1 rounded-lg text-sm transition-all ${
                    priceType === 'wholesale' 
                      ? 'bg-accent-500 text-white' 
                      : 'bg-primary-200 dark:bg-primary-700 text-primary-700 dark:text-primary-300'
                  }`}
                >
                  Wholesale: {formatCurrency(product.wholesale_price)}
                </button>
              </div>
              <div className="text-2xl font-bold text-accent-600 dark:text-accent-400">
                {formatCurrency(currentPrice)}
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 bg-primary-200 dark:bg-primary-700 rounded-lg flex items-center justify-center"
              >
                <Minus size={16} />
              </button>
              <span className="w-8 text-center font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 bg-primary-200 dark:bg-primary-700 rounded-lg flex items-center justify-center"
              >
                <Plus size={16} />
              </button>
            </div>
            
            <button
              onClick={handleAddToCart}
              className="btn-primary px-6 py-3 flex items-center gap-2"
            >
              <ShoppingCart size={20} />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="glass-panel p-6 group hover:shadow-2xl transition-all duration-300"
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="w-full h-48 bg-gradient-to-br from-accent-100 to-electric-100 dark:from-accent-900/20 dark:to-electric-900/20 rounded-2xl mb-4 flex items-center justify-center group-hover:from-accent-200 group-hover:to-electric-200 dark:group-hover:from-accent-800/30 dark:group-hover:to-electric-800/30 transition-all duration-300 overflow-hidden cursor-pointer">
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
            <Package size={48} className="text-accent-500 opacity-50" />
          </div>
        </div>
      </Link>
      
      <div className="space-y-3">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-lg text-primary-900 dark:text-primary-100 hover:text-accent-600 dark:hover:text-accent-400 transition-colors cursor-pointer">
            {product.name}
          </h3>
        </Link>
        
        <div className="text-sm text-primary-600 dark:text-primary-400">
          {product.category} • Stock: {product.stock_quantity}
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={() => setPriceType('retail')}
            className={`flex-1 px-3 py-2 rounded-lg text-sm transition-all ${
              priceType === 'retail' 
                ? 'bg-accent-500 text-white' 
                : 'bg-primary-200 dark:bg-primary-700 text-primary-700 dark:text-primary-300'
            }`}
          >
            Retail: {formatCurrency(product.retail_price)}
          </button>
          <button
            onClick={() => setPriceType('wholesale')}
            className={`flex-1 px-3 py-2 rounded-lg text-sm transition-all ${
              priceType === 'wholesale' 
                ? 'bg-accent-500 text-white' 
                : 'bg-primary-200 dark:bg-primary-700 text-primary-700 dark:text-primary-300'
            }`}
          >
            Wholesale: {formatCurrency(product.wholesale_price)}
          </button>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-accent-600 dark:text-accent-400">
            {formatCurrency(currentPrice)}
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-8 h-8 bg-primary-200 dark:bg-primary-700 rounded-lg flex items-center justify-center"
            >
              <Minus size={16} />
            </button>
            <span className="w-8 text-center font-semibold">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="w-8 h-8 bg-primary-200 dark:bg-primary-700 rounded-lg flex items-center justify-center"
            >
              <Plus size={16} />
            </button>
          </div>
        </div>
        
        <button
          onClick={handleAddToCart}
          className="w-full btn-primary py-3 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <ShoppingCart size={20} />
          Add to Cart
        </button>
      </div>
    </motion.div>
  )
}

export default ProductCard