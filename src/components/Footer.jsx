import React from 'react'
import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'
import Logo from './Logo'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const admins = [
    { name: 'Admin 1', email: 'admin1@promatch.com' },
    { name: 'Admin 2', email: 'admin2@promatch.com' },
    { name: 'Admin 3', email: 'admin3@promatch.com' },
    { name: 'Admin 4', email: 'admin4@promatch.com' },
    { name: 'Admin 5', email: 'admin5@promatch.com' },
  ]

  return (
    <footer className="bg-primary-gray border-t border-primary-gold/20">
      <div className="container-max section-padding py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Logo size={50} />
              <span className="text-xl font-bold text-white">ProMatch</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Connecting users with verified local service providers across Ethiopia. 
              Find trusted professionals for all your service needs.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary-gold transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-gold transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-gold transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-gold transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-primary-gold transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-primary-gold transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-primary-gold transition-colors text-sm">
                  Contact
                </Link>
              </li>
              
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-primary-gold" />
                <span className="text-gray-400 text-sm">info@promatch.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-primary-gold" />
                <span className="text-gray-400 text-sm">+251 911 123 456</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin size={16} className="text-primary-gold" />
                <span className="text-gray-400 text-sm">Addis Ababa, Ethiopia</span>
              </div>
            </div>
          </div>

          {/* Admin Contacts */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Admin Team</h3>
            <div className="space-y-2">
              {admins.map((admin, index) => (
                <div key={index} className="text-sm">
                  <span className="text-gray-300">{admin.name}</span>
                  <br />
                  <a 
                    href={`mailto:${admin.email}`}
                    className="text-gray-400 hover:text-primary-gold transition-colors"
                  >
                    {admin.email}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-gold/20 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {currentYear} ProMatch. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-primary-gold transition-colors text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-gold transition-colors text-sm">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-gold transition-colors text-sm">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer