import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './contexts/AuthContext'
import { ThemeProvider } from './contexts/ThemeContext'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import AnnouncementBar from './components/common/AnnouncementBar'
import ShoppingCart from './components/common/ShoppingCart'
import Home from './pages/Home'
import Store from './pages/Store'
import Checkout from './pages/Checkout'
import ProductDetail from './pages/ProductDetail'
import Recreation from './pages/Recreation'
import Bar from './pages/Bar'
import BarDrinkDetail from './pages/BarDrinkDetail'

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <div className="min-h-screen bg-primary-50 dark:bg-primary-900 transition-all duration-300">
            <AnnouncementBar />
            <Header />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                {/* Additional routes will be added in next phases */}
                <Route path="/shop" element={<Store />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/recreation" element={<Recreation />} />
                <Route path="/bar" element={<Bar />} />
                <Route path="/bar/:id" element={<BarDrinkDetail />} />
                <Route path="/about" element={<div className="p-8 text-center">About page coming soon...</div>} />
                <Route path="/auth" element={<div className="p-8 text-center">Auth page coming soon...</div>} />
                <Route path="/admin" element={<div className="p-8 text-center">Admin page coming soon...</div>} />
              </Routes>
            </main>
            <Footer />
            <ShoppingCart />
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: 'var(--bg-main)',
                  color: 'var(--text-main)',
                  border: '1px solid var(--accent-gold)',
                },
              }}
            />
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App