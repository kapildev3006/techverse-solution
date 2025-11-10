import { motion } from 'framer-motion'

export default function About({ darkMode }) {
  return (
    <section className={`min-h-screen py-20 pt-32 transition-colors duration-300 ${
      darkMode 
        ? 'bg-gradient-to-b from-slate-900/50 to-slate-950' 
        : 'bg-gradient-to-b from-slate-50 to-white'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">About Us</h1>
          <p className={`text-xl max-w-2xl mx-auto ${
            darkMode ? 'text-slate-300' : 'text-slate-600'
          }`}>
            Learn more about our journey and what makes us different
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">Why Choose TechVerse?</h2>
            <p className={`text-lg mb-6 ${
              darkMode ? 'text-slate-300' : 'text-slate-600'
            }`}>
              We're not just developers—we're your technology partners. With over a decade of experience, we've helped hundreds of businesses transform their digital presence.
            </p>
            <div className="space-y-4">
              {[
                'Expert team of developers and designers',
                'Cutting-edge technology and best practices',
                'Dedicated support and maintenance',
                'Transparent communication and timely delivery'
              ].map((point, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 + 0.3 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-2 h-2 rounded-full bg-cyan-400" />
                  <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>{point}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-6"
          >
            {[
              { number: '500+', label: 'Projects Completed' },
              { number: '100+', label: 'Happy Clients' },
              { number: '50+', label: 'Team Members' },
              { number: '10+', label: 'Years Experience' }
            ].map((stat, idx) => (
              <div key={idx} className={`p-6 rounded-xl text-center transition-colors duration-300 ${
                darkMode 
                  ? 'border border-cyan-500/20 bg-slate-900/50' 
                  : 'border border-slate-200 bg-white shadow-sm'
              }`}>
                <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <p className={darkMode ? 'text-slate-400' : 'text-slate-600'}>{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Testimonials */}
        <div className="mt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">What Our Clients Say</h2>
            <p className={`text-xl max-w-2xl mx-auto ${
              darkMode ? 'text-slate-300' : 'text-slate-600'
            }`}>
              Real feedback from businesses we've helped transform
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Rajesh Kumar', role: 'CEO, StartupXYZ', text: 'TechVerse Solutions transformed our business with their innovative AI chatbot. Customer satisfaction increased by 40%!', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
              { name: 'Priya Sharma', role: 'Founder, E-Shop India', text: 'Their web development team built an amazing platform. Fast, secure, and user-friendly. Highly recommended!', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
              { name: 'Amit Patel', role: 'CTO, TechCorp', text: 'The mobile app they developed exceeded our expectations. Great communication and timely delivery.', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' }
            ].map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 + 0.5 }}
                className={`p-6 rounded-xl transition duration-300 ${
                  darkMode 
                    ? 'border border-cyan-500/20 bg-slate-900/50 hover:border-cyan-500/50' 
                    : 'border border-slate-200 bg-white hover:border-cyan-500/50 shadow-sm'
                }`}
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={testimonial.img}
                    alt={testimonial.name}
                    className={`w-12 h-12 rounded-full ${
                      darkMode ? 'border border-cyan-500/30' : 'border border-cyan-500/50'
                    }`}
                  />
                  <div>
                    <h4 className={`font-semibold ${
                      darkMode ? 'text-white' : 'text-slate-900'
                    }`}>{testimonial.name}</h4>
                    <p className={`text-sm ${
                      darkMode ? 'text-slate-400' : 'text-slate-600'
                    }`}>{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  ))}
                </div>
                <p className={`italic ${
                  darkMode ? 'text-slate-300' : 'text-slate-700'
                }`}>"{testimonial.text}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
