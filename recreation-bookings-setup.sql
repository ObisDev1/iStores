-- Create activity_bookings table
CREATE TABLE activity_bookings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id),
  activity_name TEXT NOT NULL,
  activity_price DECIMAL(10,2) NOT NULL,
  booking_date DATE NOT NULL,
  time_slot TEXT NOT NULL,
  participants INTEGER DEFAULT 1,
  total_amount DECIMAL(10,2) NOT NULL,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  status TEXT DEFAULT 'pending',
  qr_code TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);