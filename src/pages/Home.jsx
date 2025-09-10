import React from 'react'
import { motion } from 'framer-motion'
import { Download, Star, Users, Shield, Zap, MapPin, Clock } from 'lucide-react'
import Logo from '../components/Logo'

const Home = () => {
  const features = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "Verified Providers",
      description: "All service providers are thoroughly verified and approved by our admin team"
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "Location-Based",
      description: "Find service providers near you using our advanced location-based search"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Secure Payments",
      description: "Safe and secure payment processing through Chapa payment gateway"
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: "Rating System",
      description: "Read reviews and ratings from other users to make informed decisions"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Quick Connect",
      description: "Connect with service providers instantly after payment verification"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "24/7 Support",
      description: "Round-the-clock customer support for all your queries and concerns"
    }
  ]

  const services = [
    "Plumbing", "Electrical Work", "Tutoring", "Tailoring", 
    "Mechanical Repair", "Disk Repair", "Home Cleaning", "Gardening"
  ]

  const handleDownload = () => {
    // In a real app, this would trigger the actual download
    const link = document.createElement('a')
    link.href = '/promatch-app.apk' // This would be the actual APK file
    link.download = 'ProMatch.apk'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section-padding py-20 lg:py-32">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex justify-center lg:justify-start"
            >
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/5691659/pexels-photo-5691659.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Service Provider at Work"
                  className="rounded-2xl shadow-2xl w-full max-w-md object-cover"
                />
                <div className="absolute -bottom-6 -right-6 bg-primary-gold p-4 rounded-xl shadow-lg">
                  <div className="flex items-center space-x-2">
                    <Star className="w-5 h-5 text-primary-black fill-current" />
                    <span className="text-primary-black font-bold">4.9/5</span>
                  </div>
                  <p className="text-primary-black text-sm">User Rating</p>
                </div>
              </div>
            </motion.div>

            {/* Right side - Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight">
                  <span className="gradient-text">ProMatch</span>
                </h1>
                <p className="text-gray-300 text-lg lg:text-xl max-w-lg">
                  Ideal for both users and service providers
                </p>
                <p className="text-gray-400 text-base leading-relaxed">
                  Connect with verified local service providers in your area. From plumbers to tutors, 
                  find trusted professionals for all your needs with our secure platform.
                </p>
              </div>

              <motion.button
                onClick={handleDownload}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary flex items-center space-x-3 text-lg"
              >
                <Download className="w-6 h-6" />
                <span>Download App</span>
              </motion.button>

              <div className="flex items-center space-x-8 pt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-gold">1000+</div>
                  <div className="text-gray-400 text-sm">Service Providers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-gold">5000+</div>
                  <div className="text-gray-400 text-sm">Happy Users</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-gold">50+</div>
                  <div className="text-gray-400 text-sm">Cities</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding py-20 bg-primary-gray/30">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center space-y-4 mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-white">
              Why Choose <span className="gradient-text">ProMatch</span>?
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Experience the best way to connect with local service providers through our innovative platform
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-primary-gray p-6 rounded-xl card-hover border border-primary-gold/10"
              >
                <div className="text-primary-gold mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding py-20">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center space-y-4 mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-white">
              Available <span className="gradient-text">Services</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Find qualified professionals for a wide range of services
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-primary-gray p-4 rounded-lg text-center card-hover border border-primary-gold/10"
              >
                <span className="text-white font-medium">{service}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding py-20 bg-gradient-to-r from-primary-gold/10 to-primary-gold/5">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-4xl font-bold text-white">
                Ready to Get Started?
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Download ProMatch today and connect with trusted service providers in your area
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.button
                onClick={handleDownload}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary flex items-center space-x-3"
              >
                <Download className="w-5 h-5" />
                <span>Download for Android</span>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary"
              >
                Learn More
              </motion.button>
            </div>

            <div className="flex justify-center pt-8">
              <Logo size={100} />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home