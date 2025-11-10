import { motion } from 'framer-motion'

export default function Projects({ darkMode }) {
  const projects = [
    { title: 'E-Commerce Platform', category: 'Web Development', img: 'https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=500&h=300&fit=crop' },
    { title: 'Fitness Tracking App', category: 'Mobile App', img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop' },
    { title: 'AI Customer Support', category: 'AI Chatbot', img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop' },
    { title: 'Inventory Management', category: 'Automation', img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&h=300&fit=crop' },
    { title: 'SaaS Dashboard', category: 'UI/UX Design', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop' },
    { title: 'Healthcare Portal', category: 'Web Development', img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500&h=300&fit=crop' }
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
      darkMode ? 'bg-slate-950' : 'bg-white'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Our Projects</h2>
          <p className={`text-xl max-w-2xl mx-auto ${
            darkMode ? 'text-slate-300' : 'text-slate-600'
          }`}>
            Showcase of our latest and greatest work
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className={`group rounded-xl overflow-hidden transition duration-300 ${
                darkMode 
                  ? 'border border-cyan-500/20 bg-slate-900/50 hover:border-cyan-500/50' 
                  : 'border border-slate-200 bg-white hover:border-cyan-500/50 shadow-sm'
              }`}
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className={`text-xs mb-1 ${
                    darkMode ? 'text-cyan-300' : 'text-cyan-600'
                  }`}>{project.category}</p>
                  <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
