# iStores - Ijele Super Stores

A premium e-commerce website for iStores mini-supermarket featuring groceries, recreational activities, and royal-themed design.

## 🚀 Features

- **Royal Theme**: Elegant design with gold accents and royal blue colors
- **Light/Dark Mode**: Seamless theme switching
- **E-commerce**: Complete shopping cart and checkout system
- **Recreation Booking**: Pool, tennis, and Premier League viewing
- **Admin Dashboard**: Product and order management
- **Payment Integration**: Paystack, Opay, and WhatsApp ordering
- **Real-time Announcements**: Auto-scrolling announcement bar
- **Mobile Responsive**: Optimized for all devices

## 🛠 Tech Stack

- **Frontend**: React 18 + Vite
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Payments**: Paystack & Opay
- **Maps**: Google Maps API
- **Email**: Resend API

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd IStores
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Fill in your environment variables:
- Supabase URL and API key
- Paystack public key
- Google Maps API key
- Resend API key
- Store contact information

4. Start the development server:
```bash
npm run dev
```

## 🗄 Database Setup

Create the following tables in your Supabase project:

### Profiles Table
```sql
CREATE TABLE profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  full_name TEXT,
  phone TEXT,
  address TEXT,
  user_type TEXT DEFAULT 'customer',
  notification_preferences BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Products Table
```sql
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL,
  retail_price DECIMAL(10,2),
  wholesale_price DECIMAL(10,2),
  stock_quantity INTEGER DEFAULT 0,
  images TEXT[],
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Orders Table
```sql
CREATE TABLE orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id),
  total_amount DECIMAL(10,2),
  order_type TEXT,
  delivery_method TEXT,
  delivery_address TEXT,
  payment_method TEXT,
  payment_status TEXT DEFAULT 'pending',
  order_status TEXT DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Order Items Table
```sql
CREATE TABLE order_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID REFERENCES orders(id),
  product_id UUID REFERENCES products(id),
  quantity INTEGER,
  unit_price DECIMAL(10,2),
  total_price DECIMAL(10,2),
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Announcements Table
```sql
CREATE TABLE announcements (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  announcement_type TEXT,
  scheduled_time TIMESTAMP,
  is_active BOOLEAN DEFAULT true,
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Activity Bookings Table
```sql
CREATE TABLE activity_bookings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id),
  activity_type TEXT,
  booking_date DATE,
  time_slot TEXT,
  status TEXT DEFAULT 'confirmed',
  created_at TIMESTAMP DEFAULT NOW()
);
```

## 🎨 Design System

### Colors
- **Primary Royal**: #1e3a8a (royal-900)
- **Primary Gold**: #fbbf24 (gold-400)
- **Accent Cream**: #fef3c7 (cream-100)

### Typography
- **Display Font**: Poppins
- **Body Font**: Inter

## 📱 Development Phases

- [x] **Phase 1**: Core Setup (React + Vite, Supabase, Authentication)
- [ ] **Phase 2**: Frontend Development (Design system, Homepage, Layout)
- [ ] **Phase 3**: E-commerce Features (Products, Cart, Checkout)
- [ ] **Phase 4**: Admin Features (Dashboard, Management)
- [ ] **Phase 5**: Advanced Features (Maps, Notifications, Payments)
- [ ] **Phase 6**: Testing & Deployment

## 🚀 Deployment

The project is configured for deployment on Vercel:

1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

## 📄 License

This project is proprietary and confidential.

## 🤝 Contributing

This is a private project. Contact the development team for contribution guidelines.