import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Auth helpers
export const auth = {
  signUp: (email, password, options = {}) => supabase.auth.signUp({ email, password, options }),
  signIn: (email, password) => supabase.auth.signInWithPassword({ email, password }),
  signOut: () => supabase.auth.signOut(),
  getUser: () => supabase.auth.getUser(),
  onAuthStateChange: (callback) => supabase.auth.onAuthStateChange(callback)
}

// Database helpers
export const db = {
  // Products
  getProducts: () => supabase.from('products').select('*').eq('is_active', true),
  getProduct: (id) => supabase.from('products').select('*').eq('id', id).single(),
  
  // Orders
  createOrder: (order) => supabase.from('orders').insert(order).select().single(),
  getOrders: (userId) => supabase.from('orders').select('*, order_items(*, products(*))').eq('user_id', userId),
  
  // Profiles
  getProfile: (userId) => supabase.from('profiles').select('*').eq('id', userId).single(),
  updateProfile: (userId, updates) => supabase.from('profiles').update(updates).eq('id', userId),
  
  // Announcements
  getAnnouncements: () => supabase.from('announcements').select('*').eq('is_active', true).order('created_at', { ascending: false }),
  
  // Bar Drinks
  getBarDrinks: () => supabase.from('bar_drinks').select('*').eq('is_available', true).order('created_at', { ascending: false }),
  
  // Activity Bookings
  createBooking: (booking) => supabase.from('activity_bookings').insert(booking).select().single(),
  getUserBookings: (userId) => supabase.from('activity_bookings').select('*').eq('user_id', userId).order('created_at', { ascending: false }),
  getAllBookings: () => supabase.from('activity_bookings').select('*').order('created_at', { ascending: false }),
  updateBookingStatus: (id, status, qrCode = null) => supabase.from('activity_bookings').update({ status, qr_code: qrCode, updated_at: new Date().toISOString() }).eq('id', id)
}