import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, User, Phone, Check, X } from 'lucide-react'
import { db } from '../../services/supabase'
import { formatCurrency } from '../../utils/currency'
import toast from 'react-hot-toast'

const BookingManagement = () => {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadBookings()
  }, [])

  const loadBookings = async () => {
    try {
      const { data, error } = await db.getAllBookings()
      if (error) {
        console.error('Error loading bookings:', error)
      } else {
        setBookings(data || [])
      }
    } catch (error) {
      console.error('Error loading bookings:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleStatusUpdate = async (bookingId, status) => {
    try {
      const qrCode = status === 'approved' ? `BOOKING-${bookingId}-${Date.now()}` : null
      const { error } = await db.updateBookingStatus(bookingId, status, qrCode)
      
      if (error) {
        toast.error('Failed to update booking status')
      } else {
        toast.success(`Booking ${status} successfully`)
        loadBookings() // Reload bookings
      }
    } catch (error) {
      toast.error('An error occurred')
      console.error('Status update error:', error)
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
      case 'rejected':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
      default:
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
    }
  }

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="text-4xl mb-4">📅</div>
        <p className="text-primary-600 dark:text-primary-400">Loading bookings...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-primary-900 dark:text-primary-100">
        Activity Bookings
      </h2>
      
      {bookings.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">📅</div>
          <h3 className="text-2xl font-bold text-primary-700 dark:text-primary-300 mb-2">
            No bookings yet
          </h3>
          <p className="text-primary-500">Bookings will appear here when customers make reservations</p>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking, index) => (
            <motion.div
              key={booking.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-panel p-6"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-primary-900 dark:text-primary-100">
                    {booking.activity_name}
                  </h3>
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(booking.status)}`}>
                    {booking.status.toUpperCase()}
                  </span>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-accent-600 dark:text-accent-400">
                    {formatCurrency(booking.total_amount)}
                  </div>
                  <div className="text-sm text-primary-500">
                    {booking.participants} participant{booking.participants > 1 ? 's' : ''}
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
                <div className="flex items-center gap-2">
                  <User size={16} className="text-primary-500" />
                  <span className="text-primary-700 dark:text-primary-300">{booking.customer_name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={16} className="text-primary-500" />
                  <span className="text-primary-700 dark:text-primary-300">{booking.customer_phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-primary-500" />
                  <span className="text-primary-700 dark:text-primary-300">
                    {new Date(booking.booking_date).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-primary-500" />
                  <span className="text-primary-700 dark:text-primary-300">{booking.time_slot}</span>
                </div>
              </div>
              
              {booking.status === 'pending' && (
                <div className="flex gap-3">
                  <button
                    onClick={() => handleStatusUpdate(booking.id, 'approved')}
                    className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-colors"
                  >
                    <Check size={16} />
                    Approve
                  </button>
                  <button
                    onClick={() => handleStatusUpdate(booking.id, 'rejected')}
                    className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors"
                  >
                    <X size={16} />
                    Reject
                  </button>
                </div>
              )}
              
              {booking.qr_code && (
                <div className="mt-4 p-3 bg-primary-100 dark:bg-primary-800 rounded-xl">
                  <div className="text-sm text-primary-600 dark:text-primary-400">QR Code:</div>
                  <div className="font-mono text-sm text-primary-900 dark:text-primary-100">{booking.qr_code}</div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}

export default BookingManagement