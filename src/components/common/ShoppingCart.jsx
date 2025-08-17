import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Minus, ShoppingBag, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'
import { formatCurrency } from '../../utils/currency'

const ShoppingCart = () => {
  const { items, isOpen, toggleCart, updateQuantity, removeItem, getTotal, clearCart } = useCart()

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          onClick={toggleCart}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="absolute right-0 top-0 h-full w-full max-w-md bg-white dark:bg-primary-900 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-primary-200 dark:border-primary-700">
                <div className="flex items-center gap-3">
                  <ShoppingBag className="text-accent-500" size={24} />
                  <h2 className="text-xl font-bold text-primary-900 dark:text-primary-100">
                    Shopping Cart
                  </h2>
                </div>
                <button
                  onClick={toggleCart}
                  className="p-2 rounded-xl bg-primary-100 dark:bg-primary-800 hover:bg-primary-200 dark:hover:bg-primary-700 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto p-6">
                {items.length === 0 ? (
                  <div className="text-center py-16">
                    <ShoppingBag size={64} className="text-primary-300 dark:text-primary-600 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-primary-700 dark:text-primary-300 mb-2">
                      Your cart is empty
                    </h3>
                    <p className="text-primary-500">Add some products to get started</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {items.map((item) => (
                      <motion.div
                        key={`${item.id}-${item.priceType}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="glass-panel p-4"
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div className="flex-1">
                            <h4 className="font-semibold text-primary-900 dark:text-primary-100">
                              {item.name}
                            </h4>
                            <p className="text-sm text-primary-600 dark:text-primary-400">
                              {item.priceType} • {formatCurrency(item.unitPrice)}
                            </p>
                          </div>
                          <button
                            onClick={() => removeItem(item.id, item.priceType)}
                            className="p-1 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(item.id, item.priceType, item.quantity - 1)}
                              className="w-8 h-8 bg-primary-200 dark:bg-primary-700 rounded-lg flex items-center justify-center"
                            >
                              <Minus size={16} />
                            </button>
                            <span className="w-8 text-center font-semibold">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.priceType, item.quantity + 1)}
                              className="w-8 h-8 bg-primary-200 dark:bg-primary-700 rounded-lg flex items-center justify-center"
                            >
                              <Plus size={16} />
                            </button>
                          </div>
                          
                          <div className="text-lg font-bold text-accent-600 dark:text-accent-400">
                            {formatCurrency(item.totalPrice)}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              {items.length > 0 && (
                <div className="border-t border-primary-200 dark:border-primary-700 p-6 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-primary-900 dark:text-primary-100">
                      Total:
                    </span>
                    <span className="text-2xl font-bold text-accent-600 dark:text-accent-400">
                      {formatCurrency(getTotal())}
                    </span>
                  </div>
                  
                  <div className="space-y-3">
                    <Link to="/checkout" className="block">
                      <button onClick={toggleCart} className="w-full btn-primary py-3">
                        Proceed to Checkout
                      </button>
                    </Link>
                    <button
                      onClick={clearCart}
                      className="w-full px-6 py-3 bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-2xl font-semibold hover:bg-red-200 dark:hover:bg-red-900/30 transition-colors"
                    >
                      Clear Cart
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default ShoppingCart