import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ShoppingCart, Plus, Minus } from 'lucide-react'
import { db } from '../services/supabase'
import { useCart } from '../hooks/useCart'
import { formatCurrency } from '../utils/currency'
import toast from 'react-hot-toast'

const BarDrinkDetail = () => {
  const { id } = useParams()
  const [drink, setDrink] = useState(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const { addItem } = useCart()

  useEffect(() => {
    loadDrink()
  }, [id])

  const loadDrink = async () => {
    try {
      const { data, error } = await db.getBarDrinks()
      if (error || !data) {
        console.error('Error loading drink:', error)
      } else {
        const foundDrink = data.find(d => d.id === id)
        setDrink(foundDrink)
      }
    } catch (error) {
      console.error('Error loading drink:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = () => {
    const cartItem = {
      ...drink,
      retail_price: drink.price,
      wholesale_price: drink.price,
      category: drink.category
    }
    addItem(cartItem, quantity, 'retail')
    toast.success(`Added ${drink.name} to cart`)
  }

  if (loading) {
    return (
      <div className="min-h-screen pt-32 pb-16 bg-gradient-to-br from-primary-900 via-primary-800 to-gold-900">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center">
          <div className="text-6xl mb-4 text-gold-400">🥃</div>
          <p className="text-gold-300 text-xl">Loading drink details...</p>
        </div>
      </div>
    )
  }

  if (!drink) {
    return (
      <div className="min-h-screen pt-32 pb-16 bg-gradient-to-br from-primary-900 via-primary-800 to-gold-900">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gold-300 mb-4">Drink not found</h1>
          <Link to="/bar" className="btn-primary">Back to Bar</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-32 pb-16 bg-gradient-to-br from-primary-900 via-primary-800 to-gold-900">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <Link to="/bar" className="inline-flex items-center gap-2 text-gold-300 hover:text-gold-200 transition-colors mb-8">
          <ArrowLeft size={20} />
          Back to Bar
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="aspect-[3/4] bg-gradient-to-br from-gold-100 to-amber-100 dark:from-gold-900/20 dark:to-amber-900/20 rounded-3xl overflow-hidden">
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
                <div className="text-8xl opacity-30">🥃</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <div className="text-sm text-gold-400 font-medium mb-2">
                {drink.category}
              </div>
              <h1 className="text-4xl font-bold text-gold-200 mb-4">
                {drink.name}
              </h1>
              <p className="text-lg text-gold-300 leading-relaxed">
                {drink.description}
              </p>
            </div>

            {drink.alcohol_content && (
              <div className="flex items-center gap-2 text-sm">
                <span className="text-gold-400">Alcohol Content:</span>
                <span className="text-gold-300">{drink.alcohol_content}%</span>
              </div>
            )}

            <div className="bg-gold-900/20 p-6 rounded-2xl">
              <div className="text-3xl font-bold text-gold-400 mb-4">
                {formatCurrency(drink.price)}
              </div>

              <div className="flex items-center gap-4 mb-6">
                <span className="text-lg font-semibold text-gold-200">Quantity:</span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 bg-gold-800 rounded-xl flex items-center justify-center hover:bg-gold-700 transition-colors"
                  >
                    <Minus size={20} className="text-gold-200" />
                  </button>
                  <span className="w-12 text-center text-xl font-semibold text-gold-200">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 bg-gold-800 rounded-xl flex items-center justify-center hover:bg-gold-700 transition-colors"
                  >
                    <Plus size={20} className="text-gold-200" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-gold-800/50 rounded-2xl mb-6">
                <span className="text-lg font-semibold text-gold-200">Total:</span>
                <span className="text-2xl font-bold text-gold-400">
                  {formatCurrency(drink.price * quantity)}
                </span>
              </div>

              <button
                onClick={handleAddToCart}
                className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-primary-900 px-8 py-4 rounded-2xl font-semibold transition-all duration-300 hover:shadow-2xl hover:shadow-gold-500/25 hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-3"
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

export default BarDrinkDetail