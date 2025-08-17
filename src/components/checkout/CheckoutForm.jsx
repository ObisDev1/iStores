import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { User, Mail, Phone, MapPin, CreditCard, Smartphone } from 'lucide-react'
import { useCart } from '../../hooks/useCart'
import toast from 'react-hot-toast'

const CheckoutForm = ({ step, onStepChange }) => {
  const { clearCart } = useCart()
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    deliveryMethod: 'delivery',
    paymentMethod: 'paystack'
  })

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (step === 1) {
      if (!formData.fullName || !formData.phone || !formData.address) {
        toast.error('Please fill in all required fields')
        return
      }
      onStepChange(2)
    } else if (step === 2) {
      onStepChange(3)
      toast.success('Order placed successfully!')
      setTimeout(() => {
        clearCart()
      }, 2000)
    }
  }

  return (
    <motion.div
      key={step}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass-panel p-8"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {step === 1 && (
          <>
            <h2 className="text-2xl font-bold text-primary-900 dark:text-primary-100 mb-6">
              Delivery Information
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-primary-700 dark:text-primary-300 mb-2">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-primary-400" size={20} />
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="input-field pl-12"
                    placeholder="Enter your full name"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-primary-700 dark:text-primary-300 mb-2">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-primary-400" size={20} />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="input-field pl-12"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-primary-700 dark:text-primary-300 mb-2">
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-primary-400" size={20} />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="input-field pl-12"
                    placeholder="Enter your phone number"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-primary-700 dark:text-primary-300 mb-2">
                  Delivery Method
                </label>
                <select
                  name="deliveryMethod"
                  value={formData.deliveryMethod}
                  onChange={handleInputChange}
                  className="input-field"
                >
                  <option value="delivery">Home Delivery</option>
                  <option value="pickup">Store Pickup</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-primary-700 dark:text-primary-300 mb-2">
                Delivery Address *
              </label>
              <div className="relative">
                <MapPin className="absolute left-4 top-4 text-primary-400" size={20} />
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="input-field pl-12 h-24 resize-none"
                  placeholder="Enter your full address"
                  required
                />
              </div>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h2 className="text-2xl font-bold text-primary-900 dark:text-primary-100 mb-6">
              Payment Method
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-center p-4 border-2 border-primary-200 dark:border-primary-700 rounded-2xl cursor-pointer hover:border-accent-500 transition-colors">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="paystack"
                  checked={formData.paymentMethod === 'paystack'}
                  onChange={handleInputChange}
                  className="mr-4"
                />
                <CreditCard className="text-accent-500 mr-3" size={24} />
                <div>
                  <div className="font-semibold text-primary-900 dark:text-primary-100">
                    Paystack
                  </div>
                  <div className="text-sm text-primary-600 dark:text-primary-400">
                    Pay with card, bank transfer, or USSD
                  </div>
                </div>
              </div>

              <div className="flex items-center p-4 border-2 border-primary-200 dark:border-primary-700 rounded-2xl cursor-pointer hover:border-accent-500 transition-colors">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="opay"
                  checked={formData.paymentMethod === 'opay'}
                  onChange={handleInputChange}
                  className="mr-4"
                />
                <Smartphone className="text-accent-500 mr-3" size={24} />
                <div>
                  <div className="font-semibold text-primary-900 dark:text-primary-100">
                    Opay
                  </div>
                  <div className="text-sm text-primary-600 dark:text-primary-400">
                    Pay with Opay wallet
                  </div>
                </div>
              </div>

              <div className="flex items-center p-4 border-2 border-primary-200 dark:border-primary-700 rounded-2xl cursor-pointer hover:border-accent-500 transition-colors">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="whatsapp"
                  checked={formData.paymentMethod === 'whatsapp'}
                  onChange={handleInputChange}
                  className="mr-4"
                />
                <Phone className="text-accent-500 mr-3" size={24} />
                <div>
                  <div className="font-semibold text-primary-900 dark:text-primary-100">
                    WhatsApp Order
                  </div>
                  <div className="text-sm text-primary-600 dark:text-primary-400">
                    Complete order via WhatsApp
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {step === 3 && (
          <div className="text-center py-8">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-3xl font-bold text-primary-900 dark:text-primary-100 mb-4">
              Order Confirmed!
            </h2>
            <p className="text-primary-600 dark:text-primary-400 mb-8">
              Thank you for your order. We'll contact you shortly to confirm delivery details.
            </p>
          </div>
        )}

        <div className="flex justify-between pt-6">
          {step > 1 && step < 3 && (
            <button
              type="button"
              onClick={() => onStepChange(step - 1)}
              className="px-8 py-3 bg-primary-200 dark:bg-primary-700 text-primary-700 dark:text-primary-300 rounded-2xl font-semibold hover:bg-primary-300 dark:hover:bg-primary-600 transition-colors"
            >
              Back
            </button>
          )}
          
          {step < 3 && (
            <button
              type="submit"
              className="btn-primary ml-auto"
            >
              {step === 1 ? 'Continue to Payment' : 'Place Order'}
            </button>
          )}
        </div>
      </form>
    </motion.div>
  )
}

export default CheckoutForm