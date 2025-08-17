import React from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Clock, Instagram, Twitter, Facebook } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900 via-accent-900 to-electric-900"></div>
      <div className="absolute inset-0 opacity-50">
        <div className="w-full h-full" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.02'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-4 mb-8">
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-accent-500 via-electric-500 to-neon-500 rounded-3xl flex items-center justify-center">
                  <span className="text-white font-bold text-2xl">i</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-accent-500 via-electric-500 to-neon-500 rounded-3xl blur-xl opacity-30"></div>
              </div>
              <span className="text-3xl font-display font-bold text-white">Stores</span>
            </div>
            
            <p className="text-white/70 mb-8 max-w-md text-lg leading-relaxed">
              Ijele Super Stores - Where innovation meets tradition. Experience premium shopping 
              and entertainment in a world-class environment.
            </p>
            
            <div className="flex items-center space-x-4 glass-panel px-6 py-4 w-fit">
              <Clock size={20} className="text-neon-400" />
              <span className="text-white/80 font-medium">Mon-Sun: 7AM - 10PM</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold text-white mb-8 relative">
              Quick Links
              <div className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-accent-500 to-electric-500 rounded-full"></div>
            </h3>
            <ul className="space-y-4">
              {[
                { name: 'Shop', href: '/shop' },
                { name: 'Recreation', href: '/recreation' },
                { name: 'Bar', href: '/bar' },
                { name: 'About Us', href: '/about' }
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.href} 
                    className="text-white/70 hover:text-white transition-all duration-300 hover:translate-x-2 inline-block font-medium"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold text-white mb-8 relative">
              Contact
              <div className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-electric-500 to-neon-500 rounded-full"></div>
            </h3>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="text-accent-400" />
                </div>
                <span className="text-white/70 text-sm leading-relaxed">
                  {import.meta.env.VITE_STORE_ADDRESS || 'Store Address, City, State'}
                </span>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center">
                  <Phone size={18} className="text-electric-400" />
                </div>
                <span className="text-white/70 text-sm">
                  {import.meta.env.VITE_STORE_PHONE_NUMBER || '+234 XXX XXX XXXX'}
                </span>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center">
                  <Mail size={18} className="text-neon-400" />
                </div>
                <span className="text-white/70 text-sm">info@istores.com</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-8">
              <h4 className="text-white font-semibold mb-4">Follow Us</h4>
              <div className="flex space-x-3">
                {[
                  { icon: Instagram, color: 'hover:text-pink-400' },
                  { icon: Twitter, color: 'hover:text-blue-400' },
                  { icon: Facebook, color: 'hover:text-blue-500' }
                ].map((social, index) => (
                  <button
                    key={index}
                    className={`w-12 h-12 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center text-white/70 ${social.color} transition-all duration-300 hover:scale-110 hover:bg-white/20`}
                  >
                    <social.icon size={20} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-16 pt-8 text-center">
          <p className="text-white/50 text-sm">
            © 2024 iStores - Ijele Super Stores. All rights reserved. | Designed with ❤️ for the future
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer