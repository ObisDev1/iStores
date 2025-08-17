import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShoppingBag, Users, Coffee, MapPin, Star, Clock, Sparkles, Zap, Heart } from 'lucide-react'
import ShopPreview from '../components/common/ShopPreview'

const Home = () => {
  const features = [
    {
      icon: ShoppingBag,
      title: 'Premium Groceries',
      description: 'Fresh, quality products at wholesale and retail prices',
      link: '/shop',
      gradient: 'from-accent-500 to-electric-500',
      iconColor: 'text-white'
    },
    {
      icon: Users,
      title: 'Recreation Center',
      description: 'Pool, tennis, and Premier League viewing facilities',
      link: '/recreation',
      gradient: 'from-electric-500 to-neon-500',
      iconColor: 'text-white'
    },
    {
      icon: Coffee,
      title: 'Royal Bar',
      description: 'Premium drinks and refreshments in elegant setting',
      link: '/bar',
      gradient: 'from-neon-500 to-accent-600',
      iconColor: 'text-white'
    }
  ]

  const stats = [
    { label: 'Happy Customers', value: '500+', icon: Heart },
    { label: 'Products Available', value: '1000+', icon: ShoppingBag },
    { label: 'Years of Service', value: '5+', icon: Star },
    { label: 'Daily Visitors', value: '100+', icon: Users }
  ]

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Hero Background Image */}
        <div className="absolute inset-0">
          <img 
            src="/assets/hero.png" 
            alt="iStores Hero Background" 
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.style.display = 'none'
              e.target.nextSibling.style.display = 'block'
            }}
          />
          <div className="w-full h-full bg-gradient-to-br from-orange-50 via-gold-50 to-amber-50 dark:from-primary-900 dark:via-orange-900/20 dark:to-gold-900/20 border-4 border-dashed border-yellow-400 flex items-center justify-center" style={{display: 'none'}}>
            <div className="text-center">
              <div className="text-orange-600 dark:text-orange-400 text-lg font-semibold mb-2">Hero Background Image</div>
              <div className="text-orange-500 dark:text-orange-500 text-sm mb-1">Replace: /assets/hero.png</div>
              <div className="text-orange-400 dark:text-orange-600 text-xs mb-1">Size: 1920x1080px</div>
              <div className="text-orange-300 dark:text-orange-700 text-xs">Format: JPG, PNG, or WebP</div>
            </div>
          </div>
        </div>
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-orange-900/10 to-gold-900/20"></div>
        
        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ 
              x: [0, 100, 0],
              y: [0, -100, 0],
              rotate: [0, 180, 360]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-br from-orange-500/20 to-gold-500/20 rounded-[2rem] blur-xl"
          />
          <motion.div
            animate={{ 
              x: [0, -150, 0],
              y: [0, 100, 0],
              rotate: [360, 180, 0]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-20 right-20 w-40 h-40 bg-gradient-to-br from-amber-500/20 to-orange-600/20 rounded-[3rem] blur-xl"
          />
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-10 w-24 h-24 bg-gradient-to-br from-gold-500/30 to-amber-500/30 rounded-full blur-lg"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="flex items-center justify-center mb-8">
              <Sparkles className="text-amber-500 mr-4" size={32} />
              <h1 className="text-4xl sm:text-6xl md:text-8xl font-display font-bold">
                <span className="bg-gradient-to-r from-orange-600 via-gold-600 to-amber-600 dark:from-orange-400 dark:via-gold-400 dark:to-amber-400 bg-clip-text text-transparent">
                  iStores
                </span>
              </h1>
              <Sparkles className="text-gold-500 ml-4" size={32} />
            </div>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-xl sm:text-2xl md:text-4xl font-bold hero-text mb-4"
            >
              Ijele Super Stores
            </motion.p>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-sm sm:text-lg md:text-xl hero-text mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed px-4"
            >
              Experience the future of shopping with our premium groceries, recreational activities, 
              and cutting-edge hospitality services.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Link to="/shop" className="btn-primary group">
              <span className="flex items-center">
                Shop Now
                <Zap className="ml-2 group-hover:rotate-12 transition-transform duration-300" size={20} />
              </span>
            </Link>
            <Link to="/recreation" className="btn-gold">
              Explore Activities
            </Link>
          </motion.div>

          {/* Horizontal Shop Preview */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="mt-20"
          >
            <ShopPreview />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-transparent dark:via-black/20"></div>
        
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-display font-bold bg-gradient-to-r from-primary-900 to-accent-600 dark:from-primary-100 dark:to-accent-400 bg-clip-text text-transparent mb-6">
              What We Offer
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-primary-600 dark:text-primary-400 max-w-3xl mx-auto px-4">
              Discover our premium services designed to elevate your lifestyle
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="feature-blob feature-card group cursor-pointer"
              >
                <div className="relative z-10">
                  <div className="w-20 h-20 feature-icon rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="feature-text" size={40} />
                  </div>
                  <h3 className="text-2xl font-bold feature-text mb-4">
                    {feature.title}
                  </h3>
                  <p className="feature-text mb-8 leading-relaxed opacity-90">
                    {feature.description}
                  </p>
                  <Link
                    to={feature.link}
                    className="inline-flex items-center feature-text font-semibold hover:opacity-80 transition-colors group-hover:translate-x-2 transition-transform duration-300"
                  >
                    Explore More
                    <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
                
                {/* Decorative elements */}
                <div className="absolute top-4 right-4 w-16 h-16 bg-white/10 rounded-full blur-xl"></div>
                <div className="absolute bottom-4 left-4 w-12 h-12 bg-white/10 rounded-full blur-lg"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900 via-accent-800 to-electric-800 dark:from-primary-950 dark:via-accent-900 dark:to-electric-900"></div>
        <div className="absolute inset-0 opacity-50">
          <div className="w-full h-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-neon-400 to-neon-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="text-primary-900" size={28} />
                </div>
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-white/70 text-sm md:text-base font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-50 via-electric-50 to-neon-50 dark:from-primary-900 dark:via-accent-900/20 dark:to-electric-900/20"></div>
        
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-display font-bold bg-gradient-to-r from-primary-900 to-accent-600 dark:from-primary-100 dark:to-accent-400 bg-clip-text text-transparent mb-8">
              Visit Us Today
            </h2>
            <p className="text-xl text-primary-600 dark:text-primary-400 mb-12 max-w-3xl mx-auto leading-relaxed">
              Step into the future of retail. Premium quality, exceptional service, 
              and unforgettable experiences await you.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
              <div className="flex items-center space-x-3 glass-panel px-8 py-4">
                <MapPin className="text-accent-500" size={24} />
                <span className="text-primary-700 dark:text-primary-300 font-medium">Find us on Google Maps</span>
              </div>
              <Link to="/about" className="btn-neon">
                Get Directions
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home