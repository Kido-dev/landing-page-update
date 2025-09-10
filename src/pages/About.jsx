import React from 'react'
import { motion } from 'framer-motion'
import { Target, Eye, Award, Users, Shield, Zap } from 'lucide-react'

const About = () => {
  const values = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Trust & Security",
      description: "We prioritize the safety and security of all our users through rigorous verification processes."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Community First",
      description: "Building strong connections between service providers and users in local communities."
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Quality Assurance",
      description: "Ensuring high-quality services through our rating system and continuous monitoring."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Innovation",
      description: "Leveraging technology to make service discovery and connection seamless and efficient."
    }
  ]

  const team = [
    {
      name: "Development Team",
      role: "Full-Stack Developers",
      description: "Experienced developers passionate about creating solutions that connect communities."
    },
    {
      name: "Admin Team",
      role: "Platform Moderators",
      description: "Dedicated administrators ensuring platform quality and user safety."
    },
    {
      name: "Support Team",
      role: "Customer Success",
      description: "Committed to providing excellent support and user experience."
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
              About <span className="gradient-text">ProMatch</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              ProMatch is a revolutionary platform designed to bridge the gap between users seeking services 
              and skilled local service providers across Ethiopia.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding py-20 bg-primary-gray/30">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="flex items-center space-x-4">
                <Target className="w-10 h-10 text-primary-gold" />
                <h2 className="text-3xl font-bold text-white">Our Mission</h2>
              </div>
              <p className="text-gray-300 text-lg leading-relaxed">
                To create a trusted ecosystem where users can easily find and connect with verified local 
                service providers, while empowering skilled professionals to grow their businesses and 
                serve their communities effectively.
              </p>
              <div className="bg-primary-gray p-6 rounded-xl border border-primary-gold/20">
                <h3 className="text-xl font-semibold text-white mb-3">What We Do</h3>
                <ul className="space-y-2 text-gray-300">
                  <li>• Connect users with verified service providers</li>
                  <li>• Ensure secure payment processing</li>
                  <li>• Maintain quality through ratings and reviews</li>
                  <li>• Provide 24/7 customer support</li>
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="flex items-center space-x-4">
                <Eye className="w-10 h-10 text-primary-gold" />
                <h2 className="text-3xl font-bold text-white">Our Vision</h2>
              </div>
              <p className="text-gray-300 text-lg leading-relaxed">
                To become Ethiopia's leading platform for local services, fostering economic growth 
                and community development by making quality services accessible to everyone, everywhere.
              </p>
              <div className="bg-primary-gray p-6 rounded-xl border border-primary-gold/20">
                <h3 className="text-xl font-semibold text-white mb-3">Our Impact</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary-gold">1000+</div>
                    <div className="text-gray-400 text-sm">Verified Providers</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary-gold">5000+</div>
                    <div className="text-gray-400 text-sm">Satisfied Users</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary-gold">50+</div>
                    <div className="text-gray-400 text-sm">Cities Covered</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary-gold">99%</div>
                    <div className="text-gray-400 text-sm">Success Rate</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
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
              Our <span className="gradient-text">Values</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              The principles that guide everything we do at ProMatch
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-primary-gray p-8 rounded-xl card-hover border border-primary-gold/10"
              >
                <div className="text-primary-gold mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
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
              How <span className="gradient-text">ProMatch</span> Works
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Simple steps to connect with the right service provider
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Search & Browse",
                description: "Use our location-based search to find service providers near you. Browse categories and read reviews."
              },
              {
                step: "02",
                title: "Choose & Pay",
                description: "Select your preferred provider and make a secure payment to unlock their contact information."
              },
              {
                step: "03",
                title: "Connect & Review",
                description: "Contact the provider directly, get your service done, and leave a review for others."
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center space-y-4"
              >
                <div className="w-16 h-16 bg-primary-gold text-primary-black rounded-full flex items-center justify-center text-2xl font-bold mx-auto">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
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
              Our <span className="gradient-text">Team</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Meet the dedicated professionals behind ProMatch
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-primary-gray p-8 rounded-xl text-center card-hover border border-primary-gold/10"
              >
                <div className="w-20 h-20 bg-primary-gold/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-10 h-10 text-primary-gold" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {member.name}
                </h3>
                <p className="text-primary-gold mb-3">
                  {member.role}
                </p>
                <p className="text-gray-400 leading-relaxed">
                  {member.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default About