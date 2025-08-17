import React from 'react'
import { Package } from 'lucide-react'
import { useCart } from '../../hooks/useCart'
import { formatCurrency } from '../../utils/currency'

const OrderSummary = () => {
  const { items, getTotal } = useCart()
  const deliveryFee = 2500.00
  const total = getTotal() + deliveryFee

  return (
    <div className="glass-panel p-6 sticky top-40">
      <h3 className="text-xl font-bold text-primary-900 dark:text-primary-100 mb-6">
        Order Summary
      </h3>
      
      <div className="space-y-4 mb-6">
        {items.map((item) => (
          <div key={`${item.id}-${item.priceType}`} className="flex items-center gap-3">
            <div className="w-16 h-16 bg-gradient-to-br from-accent-100 to-electric-100 dark:from-accent-900/20 dark:to-electric-900/20 rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden">
              {item.images && item.images.length > 0 ? (
                <img 
                  src={item.images[0]} 
                  alt={item.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.nextSibling.style.display = 'flex'
                  }}
                />
              ) : null}
              <div className={`w-full h-full flex items-center justify-center ${item.images && item.images.length > 0 ? 'hidden' : ''}`}>
                <Package size={20} className="text-accent-500 opacity-50" />
              </div>
            </div>
            
            <div className="flex-1">
              <h4 className="font-medium text-primary-900 dark:text-primary-100 text-sm">
                {item.name}
              </h4>
              <p className="text-xs text-primary-600 dark:text-primary-400">
                {item.priceType} • Qty: {item.quantity}
              </p>
            </div>
            
            <div className="text-sm font-semibold text-primary-900 dark:text-primary-100">
              {formatCurrency(item.totalPrice)}
            </div>
          </div>
        ))}
      </div>
      
      <div className="border-t border-primary-200 dark:border-primary-700 pt-4 space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-primary-600 dark:text-primary-400">Subtotal</span>
          <span className="text-primary-900 dark:text-primary-100">{formatCurrency(getTotal())}</span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-primary-600 dark:text-primary-400">Delivery</span>
          <span className="text-primary-900 dark:text-primary-100">{formatCurrency(deliveryFee)}</span>
        </div>
        
        <div className="flex justify-between text-lg font-bold border-t border-primary-200 dark:border-primary-700 pt-3">
          <span className="text-primary-900 dark:text-primary-100">Total</span>
          <span className="text-accent-600 dark:text-accent-400">{formatCurrency(total)}</span>
        </div>
      </div>
    </div>
  )
}

export default OrderSummary