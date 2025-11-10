import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Home({ darkMode }) {
  return (
    <section className={`relative min-h-screen flex items-center justify-center overflow-hidden pt-20 transition-colors duration-300 ${
      darkMode ? '' : 'bg-gradient-to-b from-slate-50 to-white'
    }`}>
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className={`text-sm ${
                darkMode ? 'text-cyan-300' : 'text-cyan-600'
              }`}>Innovating with AI & Technology</span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6"
            >
              Transform Your Business with
              <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                Cutting-Edge Technology
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className={`text-lg mb-8 max-w-xl ${
                darkMode ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              We build innovative web and mobile solutions, AI-powered chatbots, and automation systems that drive business growth and customer satisfaction.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition duration-300"
              >
                Start Project
                <ArrowRight size={20} />
              </Link>
              <Link
                to="/services"
                className={`inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-semibold transition duration-300 ${
                  darkMode 
                    ? 'border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/10' 
                    : 'border border-cyan-600 text-cyan-600 hover:bg-cyan-50'
                }`}
              >
                Explore Services
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Video/Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className={`relative aspect-square rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 ${
              darkMode 
                ? 'border border-cyan-500/30 shadow-cyan-500/20' 
                : 'border border-cyan-500/50 shadow-cyan-500/30'
            }`}>
              <video
                className="w-full h-full object-cover"
                src="https://cdn.coverr.co/videos/coverr-typing-on-a-laptop-10754/1080p.mp4"
                autoPlay
                muted
                loop
                playsInline
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/40 to-transparent" />
            </div>
            {/* Floating Cards */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className={`absolute -bottom-6 -left-6 px-4 py-3 rounded-lg shadow-lg transition-colors duration-300 ${
                darkMode 
                  ? 'bg-slate-900 border border-cyan-500/30' 
                  : 'bg-white border border-cyan-500/50'
              }`}
            >
              <p className={`text-sm font-semibold ${
                darkMode ? 'text-cyan-300' : 'text-cyan-600'
              }`}>⚡ 10+ Years Experience</p>
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
              className={`absolute -top-6 -right-6 px-4 py-3 rounded-lg shadow-lg transition-colors duration-300 ${
                darkMode 
                  ? 'bg-slate-900 border border-blue-500/30' 
                  : 'bg-white border border-blue-500/50'
              }`}
            >
              <p className={`text-sm font-semibold ${
                darkMode ? 'text-blue-300' : 'text-blue-600'
              }`}>🚀 500+ Projects</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
