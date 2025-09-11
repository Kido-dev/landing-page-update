import React, { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const navRef = useRef(null)
  const pendingCloseRef = useRef(null)   // which section should trigger a close when visible
  const isOpenRef = useRef(isOpen)       // keep latest isOpen for observer callback

  const navigation = [
    { name: 'Home', href: 'home' },
    { name: 'About', href: 'about' },
    { name: 'Contact', href: 'contact' },
  ]

  // keep isOpenRef synced
  useEffect(() => {
    isOpenRef.current = isOpen
  }, [isOpen])

  // Scroll to section with offset for sticky navbar and set pendingCloseRef (for mobile)
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId)
    const navEl = navRef.current
    const navHeight = navEl ? navEl.offsetHeight : 0

    if (!section) return

    // compute exact target so the section lands right below the sticky navbar
    const top = section.getBoundingClientRect().top + window.pageYOffset - navHeight

    // mark this section as "close menu when visible" (used only on mobile)
    pendingCloseRef.current = sectionId

    // immediate visual feedback: set active section (so color changes instantly)
    setActiveSection(sectionId)

    // perform precise smooth scroll
    window.scrollTo({ top, behavior: 'smooth' })
  }

  // Use IntersectionObserver to detect which section is visible and to close mobile menu when appropriate
  useEffect(() => {
    const navEl = navRef.current
    const navHeight = navEl ? navEl.offsetHeight : 0

    // rootMargin shifts the viewport for intersection checks so the top aligns with the sticky navbar
    const observerOptions = {
      root: null,
      rootMargin: `-${navHeight}px 0px 0px 0px`,
      threshold: [0.55, 0.6, 0.75], // section considered visible when roughly >55% visible
    }

    const observerCallback = (entries) => {
      // pick the most visible intersecting entry (if any)
      const visibleEntries = entries.filter((e) => e.isIntersecting)
      if (visibleEntries.length > 0) {
        visibleEntries.sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        const topEntry = visibleEntries[0]
        const id = topEntry.target.id

        // update activeSection immediately for snappy UI
        setActiveSection(id)

        // if we clicked a mobile link and this is the section we wanted, close the menu now
        if (pendingCloseRef.current && pendingCloseRef.current === id && isOpenRef.current) {
          setIsOpen(false)
          pendingCloseRef.current = null
        }
      }
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)

    // observe each section that exists in the DOM
    navigation.forEach((item) => {
      const el = document.getElementById(item.href)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []) // run once on mount

  return (
    <nav ref={navRef} className="bg-primary-black/95 backdrop-blur-sm border-b border-primary-gray/20 sticky top-0 z-50">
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
                // active state has NO transition (instant). hover uses a short transition.
                className={`text-sm font-medium ${
                  activeSection === item.href ? 'text-primary-gold' : 'text-gray-300'
                } hover:text-primary-gold hover:transition-colors hover:duration-150`}
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => {
                setIsOpen((p) => {
                  const next = !p
                  isOpenRef.current = next
                  return next
                })
              }}
              className="text-gray-300 hover:text-primary-gold transition-colors"
              aria-expanded={isOpen}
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
                  className={`block px-3 py-2 text-base font-medium rounded-lg w-full text-left ${
                    activeSection === item.href
                      ? 'text-primary-gold bg-primary-gold/10'
                      : 'text-gray-300 hover:text-primary-gold hover:bg-primary-gold/5 hover:transition-colors hover:duration-150'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar


