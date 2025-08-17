import React, { Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './contexts/AuthContext'
import { ThemeProvider } from './contexts/ThemeContext'
import { AnnouncementProvider } from './contexts/AnnouncementContext'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import AnnouncementBar from './components/common/AnnouncementBar'
import ShoppingCart from './components/common/ShoppingCart'

// Lazy load pages
const Home = React.lazy(() => import('./pages/Home'))
const Store = React.lazy(() => import('./pages/Store'))
const Checkout = React.lazy(() => import('./pages/Checkout'))
const ProductDetail = React.lazy(() => import('./pages/ProductDetail'))
const Recreation = React.lazy(() => import('./pages/Recreation'))
const Bar = React.lazy(() => import('./pages/Bar'))
const BarDrinkDetail = React.lazy(() => import('./pages/BarDrinkDetail'))

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AnnouncementProvider>
        <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <div className="min-h-screen bg-primary-50 dark:bg-primary-900 transition-all duration-300">
            <AnnouncementBar />
            <Header />
            <main className="flex-1">
              <Suspense fallback={
                <div className="min-h-screen flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl mb-4 animate-spin">👑</div>
                    <p className="text-primary-600 dark:text-primary-400">Loading...</p>
                  </div>
                </div>
              }>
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
              </Suspense>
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
        </AnnouncementProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App