import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ShoppingCart, Plus, Minus, Package } from 'lucide-react'
import { db } from '../services/supabase'
import { useCart } from '../hooks/useCart'
import { formatCurrency } from '../utils/currency'
import toast from 'react-hot-toast'
import ImageGallery from '../components/product/ImageGallery'

const ProductDetail = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [priceType, setPriceType] = useState('retail')
  const [quantity, setQuantity] = useState(1)
  const { addItem } = useCart()

  const sampleProduct = {
    id: 1,
    name: 'Premium Rice 5kg',
    description: 'High-quality premium rice sourced from the finest farms. Perfect for all your cooking needs with excellent taste and texture.',
    category: 'Groceries',
    retail_price: 12500.00,
    wholesale_price: 10000.00,
    stock_quantity: 50,
    images: []
  }

  useEffect(() => {
    loadProduct()
  }, [id])

  const loadProduct = async () => {
    try {
      const { data, error } = await db.getProduct(id)
      if (error || !data) {
        setProduct(sampleProduct)
      } else {
        setProduct(data)
      }
    } catch (error) {
      setProduct(sampleProduct)
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = () => {
    addItem(product, quantity, priceType)
    toast.success(`Added ${product.name} to cart`)
  }

  if (loading) {
    return (
      <div className="min-h-screen pt-32 pb-16">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-primary-200 dark:bg-primary-700 rounded mb-8 w-32"></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="h-96 bg-primary-200 dark:bg-primary-700 rounded-3xl"></div>
              <div className="space-y-4">
                <div className="h-8 bg-primary-200 dark:bg-primary-700 rounded"></div>
                <div className="h-4 bg-primary-200 dark:bg-primary-700 rounded w-3/4"></div>
                <div className="h-20 bg-primary-200 dark:bg-primary-700 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen pt-32 pb-16">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-primary-900 dark:text-primary-100 mb-4">
            Product not found
          </h1>
          <Link to="/shop" className="btn-primary">
            Back to Store
          </Link>
        </div>
      </div>
    )
  }

  const currentPrice = priceType === 'wholesale' ? product.wholesale_price : product.retail_price

  return (
    <div className="min-h-screen pt-32 pb-16">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Back Button */}
        <Link to="/shop" className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:text-accent-500 transition-colors mb-8">
          <ArrowLeft size={20} />
          Back to Store
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <ImageGallery images={product.images} productName={product.name} />
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <div className="text-sm text-accent-600 dark:text-accent-400 font-medium mb-2">
                {product.category}
              </div>
              <h1 className="text-4xl font-bold text-primary-900 dark:text-primary-100 mb-4">
                {product.name}
              </h1>
              <p className="text-lg text-primary-600 dark:text-primary-400 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Stock Info */}
            <div className="flex items-center gap-2 text-sm">
              <Package size={16} className="text-primary-500" />
              <span className="text-primary-600 dark:text-primary-400">
                {product.stock_quantity} in stock
              </span>
            </div>

            {/* Price Selection */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-primary-900 dark:text-primary-100">
                Select Price Type
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setPriceType('retail')}
                  className={`p-4 rounded-2xl border-2 transition-all ${
                    priceType === 'retail'
                      ? 'border-accent-500 bg-accent-50 dark:bg-accent-900/20'
                      : 'border-primary-200 dark:border-primary-700 hover:border-accent-300'
                  }`}
                >
                  <div className="text-sm text-primary-600 dark:text-primary-400">Retail Price</div>
                  <div className="text-2xl font-bold text-primary-900 dark:text-primary-100">
                    {formatCurrency(product.retail_price)}
                  </div>
                </button>
                <button
                  onClick={() => setPriceType('wholesale')}
                  className={`p-4 rounded-2xl border-2 transition-all ${
                    priceType === 'wholesale'
                      ? 'border-accent-500 bg-accent-50 dark:bg-accent-900/20'
                      : 'border-primary-200 dark:border-primary-700 hover:border-accent-300'
                  }`}
                >
                  <div className="text-sm text-primary-600 dark:text-primary-400">Wholesale Price</div>
                  <div className="text-2xl font-bold text-primary-900 dark:text-primary-100">
                    {formatCurrency(product.wholesale_price)}
                  </div>
                </button>
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="text-lg font-semibold text-primary-900 dark:text-primary-100">
                  Quantity:
                </span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 bg-primary-200 dark:bg-primary-700 rounded-xl flex items-center justify-center hover:bg-primary-300 dark:hover:bg-primary-600 transition-colors"
                  >
                    <Minus size={20} />
                  </button>
                  <span className="w-12 text-center text-xl font-semibold text-primary-900 dark:text-primary-100">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 bg-primary-200 dark:bg-primary-700 rounded-xl flex items-center justify-center hover:bg-primary-300 dark:hover:bg-primary-600 transition-colors"
                  >
                    <Plus size={20} />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-primary-100 dark:bg-primary-800 rounded-2xl">
                <span className="text-lg font-semibold text-primary-900 dark:text-primary-100">
                  Total:
                </span>
                <span className="text-2xl font-bold text-accent-600 dark:text-accent-400">
                  {formatCurrency(currentPrice * quantity)}
                </span>
              </div>

              <button
                onClick={handleAddToCart}
                className="w-full btn-primary py-4 text-lg flex items-center justify-center gap-3"
              >
                <ShoppingCart size={24} />
                Add to Cart
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail