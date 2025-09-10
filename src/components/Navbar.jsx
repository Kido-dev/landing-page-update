/*import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  const navigation = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <nav className="bg-primary-black/95 backdrop-blur-sm border-b border-primary-gray/20 sticky top-0 z-50">
      <div className="container-max section-padding">
        <div className="flex justify-between items-center h-16">
          {/* Logo }
          <Link to="/" className="flex items-center space-x-2">
            <Logo size={40} />
            <span className="text-xl font-bold text-white">ProMatch</span>
          </Link>

          {/* Desktop Navigation }
          {navigation.map((item) => (
  <a
    key={item.name}
    href={item.href} // use the ID link directly
    className="text-sm font-medium text-gray-300 hover:text-primary-gold transition-colors duration-200"
    onClick={() => setIsOpen(false)}
  >
    {item.name}
  </a>
))}

          {/* Mobile menu button }
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-primary-gold transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation }
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-primary-gray/50 rounded-lg mt-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`block px-3 py-2 text-base font-medium transition-colors duration-200 ${
                    isActive(item.href)
                      ? 'text-primary-gold bg-primary-gold/10'
                      : 'text-gray-300 hover:text-primary-gold hover:bg-primary-gold/5'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <a
                href="/admin"
                target="_blank"
                rel="noopener noreferrer"
                className="block px-3 py-2 text-base font-medium text-primary-gold border border-primary-gold rounded-lg mt-2 text-center hover:bg-primary-gold hover:text-primary-black transition-all duration-200"
                onClick={() => setIsOpen(false)}
              >
                Admin Login
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar*/  

import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  const navigation = [
    { name: 'Home', href: 'home' },
    { name: 'About', href: 'about' },
    { name: 'Contact', href: 'contact' },
  ]

  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
    setIsOpen(false)
  }

  return (
    <nav className="bg-primary-black/95 backdrop-blur-sm border-b border-primary-gray/20 sticky top-0 z-50">
      <div className="container-max section-padding">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Logo size={40} />
            <span className="text-xl font-bold text-white">ProMatch</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <button
                key={item.name}
                onClick={() => handleScroll(item.href)}
                className="text-sm font-medium text-gray-300 hover:text-primary-gold transition-colors duration-200"
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-primary-gold transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-primary-gray/50 rounded-lg mt-2">
              {navigation.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleScroll(item.href)}
                  className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-primary-gold hover:bg-primary-gold/5 rounded-lg transition-colors duration-200 w-full text-left"
                >
                  {item.name}
                </button>
              ))}
              <Link
                to="/admin"
                target="_blank"
                rel="noopener noreferrer"
                className="block px-3 py-2 text-base font-medium text-primary-gold border border-primary-gold rounded-lg mt-2 text-center hover:bg-primary-gold hover:text-primary-black transition-all duration-200"
                onClick={() => setIsOpen(false)}
              >
                Admin Login
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
