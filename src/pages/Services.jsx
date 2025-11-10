import { motion } from 'framer-motion'
import { Code, Smartphone, MessageSquare, Zap, Palette } from 'lucide-react'

export default function Services({ darkMode }) {
  const services = [
    { icon: Code, title: 'Website Development', desc: 'Fast, scalable, and SEO-optimized websites built with modern tech stacks.' },
    { icon: Smartphone, title: 'Mobile App Development', desc: 'Native and cross-platform apps that deliver exceptional user experiences.' },
    { icon: MessageSquare, title: 'AI Chatbot Integration', desc: 'Intelligent chatbots powered by AI for customer support and engagement.' },
    { icon: Zap, title: 'Business Automation', desc: 'Streamline workflows and boost productivity with smart automation solutions.' },
    { icon: Palette, title: 'UI/UX Design', desc: 'Beautiful, intuitive designs that users love and businesses trust.' }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  }

  return (
    <section className={`min-h-screen py-20 pt-32 transition-colors duration-300 ${
      darkMode 
        ? 'bg-gradient-to-b from-slate-950 to-slate-900/50' 
        : 'bg-gradient-to-b from-white to-slate-50'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Our Services</h2>
          <p className={`text-xl max-w-2xl mx-auto ${
            darkMode ? 'text-slate-300' : 'text-slate-600'
          }`}>
            Comprehensive tech solutions tailored to your business needs
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(34, 211, 238, 0.2)' }}
                className={`p-6 rounded-xl transition duration-300 group cursor-pointer ${
                  darkMode 
                    ? 'border border-cyan-500/20 bg-slate-900/50 hover:border-cyan-500/50' 
                    : 'border border-slate-200 bg-white hover:border-cyan-500/50 shadow-sm'
                }`}
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 mb-4 flex items-center justify-center group-hover:scale-110 transition duration-300">
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className={`text-lg font-semibold mb-2 ${
                  darkMode ? 'text-white' : 'text-slate-900'
                }`}>{service.title}</h3>
                <p className={`text-sm ${
                  darkMode ? 'text-slate-400' : 'text-slate-600'
                }`}>{service.desc}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
