import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, MessageCircle, Clock, Users } from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    userType: 'user',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitStatus('success')
      setFormData({
        name: '',
        email: '',
        userType: 'user',
        subject: '',
        message: ''
      })
      
      // Reset status after 3 seconds
      setTimeout(() => setSubmitStatus(null), 3000)
    }, 2000)
  }

  const admins = [
    { name: 'Admin 1', email: 'admin1@promatch.com', role: 'Platform Manager' },
    { name: 'Admin 2', email: 'admin2@promatch.com', role: 'User Support' },
    { name: 'Admin 3', email: 'admin3@promatch.com', role: 'Provider Relations' },
    { name: 'Admin 4', email: 'admin4@promatch.com', role: 'Technical Support' },
    { name: 'Admin 5', email: 'admin5@promatch.com', role: 'Quality Assurance' },
  ]

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email Us",
      details: "info@promatch.com",
      description: "Send us an email anytime"
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Call Us",
      details: "+251 911 123 456",
      description: "Mon-Fri from 8am to 6pm"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Visit Us",
      details: "Addis Ababa, Ethiopia",
      description: "Come say hello at our office"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Working Hours",
      details: "Mon - Fri: 8AM - 6PM",
      description: "Weekend support available"
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section-padding py-20 lg:py-32">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-8 max-w-4xl mx-auto"
          >
            <h1 className="text-4xl lg:text-6xl font-bold text-white">
              Contact <span className="gradient-text">Us</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Have questions or need support? We're here to help! Reach out to our team 
              and we'll get back to you as soon as possible.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="section-padding py-20 bg-primary-gray/30">
        <div className="container-max">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-primary-gray p-6 rounded-xl text-center card-hover border border-primary-gold/10"
              >
                <div className="text-primary-gold mb-4 flex justify-center">
                  {info.icon}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {info.title}
                </h3>
                <p className="text-primary-gold font-medium mb-1">
                  {info.details}
                </p>
                <p className="text-gray-400 text-sm">
                  {info.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Admin Team */}
      <section className="section-padding py-20">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <h2 className="text-3xl font-bold text-white">
                  Send us a <span className="gradient-text">Message</span>
                </h2>
                <p className="text-gray-400">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-primary-gray border border-primary-gold/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary-gold transition-colors"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-primary-gray border border-primary-gold/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary-gold transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="userType" className="block text-sm font-medium text-gray-300 mb-2">
                    I am a
                  </label>
                  <select
                    id="userType"
                    name="userType"
                    value={formData.userType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-primary-gray border border-primary-gold/20 rounded-lg text-white focus:outline-none focus:border-primary-gold transition-colors"
                  >
                    <option value="user">User looking for services</option>
                    <option value="provider">Service provider</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-primary-gray border border-primary-gold/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary-gold transition-colors"
                    placeholder="What's this about?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-primary-gray border border-primary-gold/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary-gold transition-colors resize-none"
                    placeholder="Tell us more about your question or concern..."
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full btn-primary flex items-center justify-center space-x-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary-black"></div>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Send Message</span>
                    </>
                  )}
                </motion.button>

                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-primary-green/20 border border-primary-green/30 rounded-lg"
                  >
                    <p className="text-primary-green text-center">
                      Thank you! Your message has been sent successfully. We'll get back to you soon.
                    </p>
                  </motion.div>
                )}
              </form>
            </motion.div>

            {/* Admin Team */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <h2 className="text-3xl font-bold text-white">
                  Our <span className="gradient-text">Admin Team</span>
                </h2>
                <p className="text-gray-400">
                  Meet our dedicated administrators who ensure the platform runs smoothly 
                  and provide support to all users.
                </p>
              </div>

              <div className="space-y-4">
                {admins.map((admin, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-primary-gray p-6 rounded-xl border border-primary-gold/10 card-hover"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <Users className="w-6 h-6 text-primary-gold" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-white mb-1">
                          {admin.name}
                        </h3>
                        <p className="text-primary-gold text-sm mb-2">
                          {admin.role}
                        </p>
                        <a
                          href={`mailto:${admin.email}`}
                          className="text-gray-400 hover:text-primary-gold transition-colors text-sm flex items-center space-x-2"
                        >
                          <Mail className="w-4 h-4" />
                          <span>{admin.email}</span>
                        </a>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="bg-primary-gold/10 p-6 rounded-xl border border-primary-gold/20">
                <div className="flex items-center space-x-3 mb-3">
                  <MessageCircle className="w-6 h-6 text-primary-gold" />
                  <h3 className="text-lg font-semibold text-white">Quick Support</h3>
                </div>
                <p className="text-gray-300 text-sm mb-4">
                  For urgent matters, you can directly contact any of our admin team members 
                  via email. We typically respond within 2-4 hours during business hours.
                </p>
                <div className="text-sm text-gray-400">
                  <p>Response Time: 2-4 hours (business hours)</p>
                  <p>Emergency Support: Available 24/7</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact