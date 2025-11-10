import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Github, Linkedin, Twitter } from 'lucide-react'

export default function Contact({ darkMode }) {
  return (
    <section className={`min-h-screen py-20 pt-32 transition-colors duration-300 ${
      darkMode ? 'bg-slate-950' : 'bg-white'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Get a Free Consultation</h2>
          <p className={`text-xl max-w-2xl mx-auto ${
            darkMode ? 'text-slate-300' : 'text-slate-600'
          }`}>
            Let's discuss how we can help transform your business
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            onSubmit={(e) => e.preventDefault()}
            className={`p-8 rounded-xl transition-colors duration-300 ${
              darkMode 
                ? 'border border-cyan-500/20 bg-slate-900/50' 
                : 'border border-slate-200 bg-white shadow-sm'
            }`}
          >
            <div className="space-y-4">
              <div>
                <label className={`block text-sm font-semibold mb-2 ${
                  darkMode ? 'text-white' : 'text-slate-900'
                }`}>Full Name</label>
                <input
                  type="text"
                  placeholder="Your name"
                  className={`w-full px-4 py-3 rounded-lg focus:border-cyan-500 focus:outline-none transition ${
                    darkMode 
                      ? 'bg-slate-900 border border-slate-700 text-white' 
                      : 'bg-white border border-slate-300 text-slate-900'
                  }`}
                />
              </div>
              <div>
                <label className={`block text-sm font-semibold mb-2 ${
                  darkMode ? 'text-white' : 'text-slate-900'
                }`}>Email Address</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className={`w-full px-4 py-3 rounded-lg focus:border-cyan-500 focus:outline-none transition ${
                    darkMode 
                      ? 'bg-slate-900 border border-slate-700 text-white' 
                      : 'bg-white border border-slate-300 text-slate-900'
                  }`}
                />
              </div>
              <div>
                <label className={`block text-sm font-semibold mb-2 ${
                  darkMode ? 'text-white' : 'text-slate-900'
                }`}>Project Details</label>
                <textarea
                  rows="4"
                  placeholder="Tell us about your project..."
                  className={`w-full px-4 py-3 rounded-lg focus:border-cyan-500 focus:outline-none transition resize-none ${
                    darkMode 
                      ? 'bg-slate-900 border border-slate-700 text-white' 
                      : 'bg-white border border-slate-300 text-slate-900'
                  }`}
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition duration-300"
              >
                Send Message
              </button>
            </div>
          </motion.form>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                <Mail size={24} className="text-white" />
              </div>
              <div>
                <h3 className={`font-semibold mb-1 ${
                  darkMode ? 'text-white' : 'text-slate-900'
                }`}>Email</h3>
                <p className={darkMode ? 'text-slate-400' : 'text-slate-600'}>hello@techverse.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                <Phone size={24} className="text-white" />
              </div>
              <div>
                <h3 className={`font-semibold mb-1 ${
                  darkMode ? 'text-white' : 'text-slate-900'
                }`}>Phone</h3>
                <p className={darkMode ? 'text-slate-400' : 'text-slate-600'}>+91 (555) 123-4567</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                <MapPin size={24} className="text-white" />
              </div>
              <div>
                <h3 className={`font-semibold mb-1 ${
                  darkMode ? 'text-white' : 'text-slate-900'
                }`}>Location</h3>
                <p className={darkMode ? 'text-slate-400' : 'text-slate-600'}>Bangalore, India</p>
              </div>
            </div>

            <div className={`pt-8 transition-colors duration-300 ${
              darkMode ? 'border-t border-slate-800' : 'border-t border-slate-200'
            }`}>
              <h3 className={`font-semibold mb-4 ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>Follow Us</h3>
              <div className="flex gap-4">
                {[Github, Linkedin, Twitter].map((Icon, idx) => (
                  <a
                    key={idx}
                    href="#"
                    className={`w-10 h-10 rounded-lg flex items-center justify-center transition ${
                      darkMode 
                        ? 'border border-cyan-500/30 hover:bg-cyan-500/10' 
                        : 'border border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    <Icon size={20} className={darkMode ? 'text-cyan-400' : 'text-cyan-600'} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
