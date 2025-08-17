import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, User, Phone } from 'lucide-react'
import { db } from '../../services/supabase'
import { useAuth } from '../../contexts/AuthContext'
import toast from 'react-hot-toast'

const ActivityBooking = ({ activities }) => {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    activity: '',
    date: '',
    time: '',
    name: '',
    phone: '',
    participants: 1
  })

  const timeSlots = [
    '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', 
    '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'
  ]

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.activity || !formData.date || !formData.time || !formData.name || !formData.phone) {
      toast.error('Please fill in all required fields')
      return
    }
    
    setLoading(true)
    
    try {
      const selectedActivity = activities.find(a => a.id === parseInt(formData.activity))
      const totalAmount = selectedActivity.price * formData.participants
      
      const bookingData = {
        user_id: user?.id || null,
        activity_name: selectedActivity.name,
        activity_price: selectedActivity.price,
        booking_date: formData.date,
        time_slot: formData.time,
        participants: formData.participants,
        total_amount: totalAmount,
        customer_name: formData.name,
        customer_phone: formData.phone,
        status: 'pending'
      }
      
      const { data, error } = await db.createBooking(bookingData)
      
      if (error) {
        toast.error('Failed to create booking. Please try again.')
        console.error('Booking error:', error)
      } else {
        toast.success(`Booking submitted for ${selectedActivity.name}! Awaiting admin approval.`)
        setFormData({
          activity: '',
          date: '',
          time: '',
          name: '',
          phone: '',
          participants: 1
        })
      }
    } catch (error) {
      toast.error('An error occurred. Please try again.')
      console.error('Booking error:', error)
    } finally {
      setLoading(false)
    }
  }

  const selectedActivity = activities.find(a => a.id === parseInt(formData.activity))
  const totalPrice = selectedActivity ? selectedActivity.price * formData.participants : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel p-8"
    >
      <h2 className="text-2xl font-bold text-primary-900 dark:text-primary-100 mb-6 text-center">
        Book Your Activity
      </h2>
      
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-primary-700 dark:text-primary-300 mb-2">
            Select Activity *
          </label>
          <select
            name="activity"
            value={formData.activity}
            onChange={handleInputChange}
            className="input-field"
            required
          >
            <option value="">Choose an activity</option>
            {activities.map(activity => (
              <option key={activity.id} value={activity.id}>
                {activity.name} - ₦{activity.price.toLocaleString()}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-700 dark:text-primary-300 mb-2">
            Date *
          </label>
          <div className="relative">
            <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 text-primary-400" size={20} />
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleInputChange}
              min={new Date().toISOString().split('T')[0]}
              className="input-field pl-12"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-700 dark:text-primary-300 mb-2">
            Time Slot *
          </label>
          <div className="relative">
            <Clock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-primary-400" size={20} />
            <select
              name="time"
              value={formData.time}
              onChange={handleInputChange}
              className="input-field pl-12"
              required
            >
              <option value="">Select time</option>
              {timeSlots.map(time => (
                <option key={time} value={time}>{time}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-700 dark:text-primary-300 mb-2">
            Number of Participants
          </label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-primary-400" size={20} />
            <input
              type="number"
              name="participants"
              value={formData.participants}
              onChange={handleInputChange}
              min="1"
              max="10"
              className="input-field pl-12"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-700 dark:text-primary-300 mb-2">
            Full Name *
          </label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-primary-400" size={20} />
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="input-field pl-12"
              placeholder="Enter your full name"
              required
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

        {totalPrice > 0 && (
          <div className="md:col-span-2 bg-accent-50 dark:bg-accent-900/20 p-4 rounded-2xl">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold text-primary-900 dark:text-primary-100">
                Total Amount:
              </span>
              <span className="text-2xl font-bold text-accent-600 dark:text-accent-400">
                ₦{totalPrice.toLocaleString()}
              </span>
            </div>
          </div>
        )}

        <div className="md:col-span-2">
          <button 
            type="submit" 
            disabled={loading}
            className="w-full btn-primary py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Submitting...' : 'Submit Booking'}
          </button>
        </div>
      </form>
    </motion.div>
  )
}

export default ActivityBooking