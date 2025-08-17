import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ShoppingCart, Sun, Moon, User, LogOut } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { useTheme } from '../../contexts/ThemeContext'
import { useCart } from '../../hooks/useCart'
import { useAnnouncement } from '../../contexts/AnnouncementContext'
import { motion, AnimatePresence } from 'framer-motion'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const { user, signOut, isAdmin } = useAuth()
  const { isDark, toggleTheme } = useTheme()
  const { toggleCart, getItemCount } = useCart()
  const { isAnnouncementVisible } = useAnnouncement()
  const location = useLocation()

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Shop', href: '/shop' },
    { name: 'Recreation', href: '/recreation' },
    { name: 'Bar', href: '/bar' },
    { name: 'About', href: '/about' },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <header className={`sticky w-full z-40 relative overflow-hidden ${isAnnouncementVisible ? 'top-16' : 'top-0'}`}>
      {/* Nav Background Image */}
      <div className="absolute inset-0">
        <img 
          src="/assets/nav.png" 
          alt="Navigation Background" 
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.style.display = 'none'
            e.target.nextSibling.style.display = 'block'
          }}
        />
        <div className="w-full h-full bg-white dark:bg-primary-900 flex items-center justify-center" style={{display: 'none'}}>
          <div className="text-center">
            <div className="text-primary-600 dark:text-primary-400 text-sm font-medium mb-1">Nav Background (Full Width x 80px)</div>
            <div className="text-primary-500 dark:text-primary-500 text-xs">/assets/nav.png</div>
          </div>
        </div>
      </div>
      <div className="relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-accent-500 via-electric-500 to-neon-500 rounded-2xl flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
                <span className="text-white font-bold text-xl">i</span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-accent-500 via-electric-500 to-neon-500 rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
            </div>
            <span className="text-xl sm:text-2xl font-display nav-text">
              Stores
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`px-6 py-3 rounded-2xl text-sm transition-all duration-300 nav-text ${
                  isActive(item.href)
                    ? 'bg-gradient-to-r from-white/20 to-white/30 shadow-lg'
                    : 'hover:bg-white/20'
                }`}
              >
                {item.name}
              </Link>
            ))}
            {isAdmin && (
              <Link
                to="/admin"
                className="px-6 py-3 rounded-2xl text-sm transition-all duration-300 nav-text bg-gradient-to-r from-white/20 to-white/30 hover:from-white/30 hover:to-white/40"
              >
                Admin
              </Link>
            )}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="p-3 rounded-2xl bg-white/20 dark:bg-black/20 backdrop-blur-xl hover:bg-white/30 dark:hover:bg-black/30 transition-all duration-300 hover:scale-110"
            >
              {isDark ? <Sun size={20} className="text-neon-500" /> : <Moon size={20} className="text-accent-600" />}
            </button>

            {/* Cart */}
            <button
              onClick={toggleCart}
              className="relative p-3 rounded-2xl bg-white/20 dark:bg-black/20 backdrop-blur-xl hover:bg-white/30 dark:hover:bg-black/30 transition-all duration-300 hover:scale-110"
            >
              <ShoppingCart size={20} className="text-primary-700 dark:text-primary-300" />
              {getItemCount() > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-electric-500 to-electric-600 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center font-bold shadow-lg">
                  {getItemCount()}
                </span>
              )}
            </button>

            {/* User menu */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="p-3 rounded-2xl bg-white/20 dark:bg-black/20 backdrop-blur-xl hover:bg-white/30 dark:hover:bg-black/30 transition-all duration-300 hover:scale-110"
                >
                  <User size={20} className="text-primary-700 dark:text-primary-300" />
                </button>
                <AnimatePresence>
                  {isUserMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: -10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: -10 }}
                      className="absolute right-0 mt-3 w-56 glass-panel shadow-2xl"
                    >
                      <Link
                        to="/profile"
                        className="block px-6 py-4 text-sm text-primary-700 dark:text-primary-300 hover:bg-white/20 dark:hover:bg-black/20 rounded-t-3xl transition-colors duration-200"
                      >
                        Profile
                      </Link>
                      <button
                        onClick={signOut}
                        className="w-full text-left px-6 py-4 text-sm text-primary-700 dark:text-primary-300 hover:bg-white/20 dark:hover:bg-black/20 rounded-b-3xl flex items-center space-x-3 transition-colors duration-200"
                      >
                        <LogOut size={16} />
                        <span>Sign Out</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link to="/auth" className="btn-primary text-sm px-6 py-3">
                Sign In
              </Link>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-3 rounded-2xl bg-white/20 dark:bg-black/20 backdrop-blur-xl hover:bg-white/30 dark:hover:bg-black/30 transition-all duration-300"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-white/20 dark:border-white/10 mt-4"
            >
              <div className="py-6 space-y-3">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`block px-6 py-4 rounded-2xl text-base transition-all duration-300 nav-text ${
                      isActive(item.href)
                        ? 'bg-gradient-to-r from-white/20 to-white/30'
                        : 'hover:bg-white/20'
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
                {isAdmin && (
                  <Link
                    to="/admin"
                    onClick={() => setIsMenuOpen(false)}
                    className="block px-6 py-4 rounded-2xl text-base transition-all duration-300 nav-text bg-gradient-to-r from-white/20 to-white/30"
                  >
                    Admin
                  </Link>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      </div>
    </header>
  )
}

export default Header