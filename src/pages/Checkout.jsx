import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, CreditCard, Truck, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart'
import CheckoutForm from '../components/checkout/CheckoutForm'
import OrderSummary from '../components/checkout/OrderSummary'

const Checkout = () => {
  const { items, getTotal } = useCart()
  const [step, setStep] = useState(1)

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-primary-900 dark:text-primary-100 mb-4">
            Your cart is empty
          </h1>
          <p className="text-primary-600 dark:text-primary-400 mb-8">
            Add some products to proceed to checkout
          </p>
          <Link to="/shop" className="btn-primary">
            Continue Shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-32 pb-16">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link to="/shop" className="p-3 rounded-2xl bg-primary-100 dark:bg-primary-800 hover:bg-primary-200 dark:hover:bg-primary-700 transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-4xl font-bold text-primary-900 dark:text-primary-100">
            Checkout
          </h1>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-12">
          <div className="flex items-center space-x-4">
            {[
              { number: 1, title: 'Information', icon: MapPin },
              { number: 2, title: 'Payment', icon: CreditCard },
              { number: 3, title: 'Confirmation', icon: Truck }
            ].map((stepItem, index) => (
              <div key={stepItem.number} className="flex items-center">
                <div className={`flex items-center justify-center w-12 h-12 rounded-2xl transition-all ${
                  step >= stepItem.number 
                    ? 'bg-accent-500 text-white' 
                    : 'bg-primary-200 dark:bg-primary-700 text-primary-600 dark:text-primary-400'
                }`}>
                  <stepItem.icon size={20} />
                </div>
                <span className={`ml-2 font-medium ${
                  step >= stepItem.number 
                    ? 'text-accent-600 dark:text-accent-400' 
                    : 'text-primary-600 dark:text-primary-400'
                }`}>
                  {stepItem.title}
                </span>
                {index < 2 && (
                  <div className={`w-16 h-1 mx-4 rounded ${
                    step > stepItem.number 
                      ? 'bg-accent-500' 
                      : 'bg-primary-200 dark:bg-primary-700'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <CheckoutForm step={step} onStepChange={setStep} />
          </div>
          <div>
            <OrderSummary />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout