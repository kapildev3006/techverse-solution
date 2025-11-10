import { motion } from 'framer-motion'
import { ArrowRight, Code, Smartphone, MessageSquare, Zap, Palette, Star, Mail, Phone, MapPin, Github, Linkedin, Twitter } from 'lucide-react'

export default function HomeComplete({ darkMode }) {
  const services = [
    { icon: Code, title: 'Website Development', desc: 'Fast, scalable, and SEO-optimized websites built with modern tech stacks.' },
    { icon: Smartphone, title: 'Mobile App Development', desc: 'Native and cross-platform apps that deliver exceptional user experiences.' },
    { icon: MessageSquare, title: 'AI Chatbot Integration', desc: 'Intelligent chatbots powered by AI for customer support and engagement.' },
    { icon: Zap, title: 'Business Automation', desc: 'Streamline workflows and boost productivity with smart automation solutions.' },
    { icon: Palette, title: 'UI/UX Design', desc: 'Beautiful, intuitive designs that users love and businesses trust.' }
  ]

  const projects = [
    { title: 'E-Commerce Platform', category: 'Web Development', img: 'https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=500&h=300&fit=crop' },
    { title: 'Fitness Tracking App', category: 'Mobile App', img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop' },
    { title: 'AI Customer Support', category: 'AI Chatbot', img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop' },
    { title: 'Inventory Management', category: 'Automation', img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&h=300&fit=crop' },
    { title: 'SaaS Dashboard', category: 'UI/UX Design', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop' },
    { title: 'Healthcare Portal', category: 'Web Development', img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500&h=300&fit=crop' }
  ]

  const testimonials = [
    { name: 'Rajesh Kumar', role: 'CEO, StartupXYZ', text: 'TechVerse Solutions transformed our business with their innovative AI chatbot. Customer satisfaction increased by 40%!', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
    { name: 'Priya Sharma', role: 'Founder, E-Shop India', text: 'Their web development team built an amazing platform. Fast, secure, and user-friendly. Highly recommended!', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
    { name: 'Amit Patel', role: 'CTO, TechCorp', text: 'The mobile app they developed exceeded our expectations. Great communication and timely delivery.', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  }

  return (
    <>
      {/* Hero Section */}
      <section id="home" className={`relative min-h-screen flex items-center justify-center overflow-hidden pt-20 transition-colors duration-300 ${
        darkMode ? '' : 'bg-gradient-to-b from-slate-50 to-white'
      }`}>
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-1/2 right-0 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 mb-6">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span className={`text-sm ${darkMode ? 'text-cyan-300' : 'text-cyan-600'}`}>Innovating with AI & Technology</span>
              </motion.div>

              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }} className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
                Transform Your Business with
                <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                  Cutting-Edge Technology
                </span>
              </motion.h1>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className={`text-lg mb-8 max-w-xl ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                We build innovative web and mobile solutions, AI-powered chatbots, and automation systems that drive business growth and customer satisfaction.
              </motion.p>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="flex flex-col sm:flex-row gap-4">
                <a href="#contact" className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition duration-300">
                  Start Project
                  <ArrowRight size={20} />
                </a>
                <a href="#services" className={`inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-semibold transition duration-300 ${darkMode ? 'border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/10' : 'border border-cyan-600 text-cyan-600 hover:bg-cyan-50'}`}>
                  Explore Services
                </a>
              </motion.div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
              <div className={`relative aspect-square rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 ${darkMode ? 'border border-cyan-500/30 shadow-cyan-500/20' : 'border border-cyan-500/50 shadow-cyan-500/30'}`}>
                <video className="w-full h-full object-cover" src="https://cdn.coverr.co/videos/coverr-typing-on-a-laptop-10754/1080p.mp4" autoPlay muted loop playsInline />
                <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/40 to-transparent" />
              </div>
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity }} className={`absolute -bottom-6 -left-6 px-4 py-3 rounded-lg shadow-lg transition-colors duration-300 ${darkMode ? 'bg-slate-900 border border-cyan-500/30' : 'bg-white border border-cyan-500/50'}`}>
                <p className={`text-sm font-semibold ${darkMode ? 'text-cyan-300' : 'text-cyan-600'}`}>⚡ 10+ Years Experience</p>
              </motion.div>
              <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 3, repeat: Infinity, delay: 0.5 }} className={`absolute -top-6 -right-6 px-4 py-3 rounded-lg shadow-lg transition-colors duration-300 ${darkMode ? 'bg-slate-900 border border-blue-500/30' : 'bg-white border border-blue-500/50'}`}>
                <p className={`text-sm font-semibold ${darkMode ? 'text-blue-300' : 'text-blue-600'}`}>🚀 500+ Projects</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className={`py-20 transition-colors duration-300 ${darkMode ? 'bg-gradient-to-b from-slate-950 to-slate-900/50' : 'bg-gradient-to-b from-white to-slate-50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Our Services</h2>
            <p className={`text-xl max-w-2xl mx-auto ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              Comprehensive tech solutions tailored to your business needs
            </p>
          </motion.div>

          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {services.map((service, idx) => {
              const Icon = service.icon
              return (
                <motion.div key={idx} variants={itemVariants} whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(34, 211, 238, 0.2)' }} className={`p-6 rounded-xl transition duration-300 group cursor-pointer ${darkMode ? 'border border-cyan-500/20 bg-slate-900/50 hover:border-cyan-500/50' : 'border border-slate-200 bg-white hover:border-cyan-500/50 shadow-sm'}`}>
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 mb-4 flex items-center justify-center group-hover:scale-110 transition duration-300">
                    <Icon size={24} className="text-white" />
                  </div>
                  <h3 className={`text-lg font-semibold mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>{service.title}</h3>
                  <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>{service.desc}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className={`py-20 transition-colors duration-300 ${darkMode ? 'bg-slate-950' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Our Projects</h2>
            <p className={`text-xl max-w-2xl mx-auto ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              Showcase of our latest and greatest work
            </p>
          </motion.div>

          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, idx) => (
              <motion.div key={idx} variants={itemVariants} whileHover={{ scale: 1.05 }} className={`group rounded-xl overflow-hidden transition duration-300 ${darkMode ? 'border border-cyan-500/20 bg-slate-900/50 hover:border-cyan-500/50' : 'border border-slate-200 bg-white hover:border-cyan-500/50 shadow-sm'}`}>
                <div className="relative aspect-video overflow-hidden">
                  <img src={project.img} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className={`text-xs mb-1 ${darkMode ? 'text-cyan-300' : 'text-cyan-600'}`}>{project.category}</p>
                    <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={`py-20 transition-colors duration-300 ${darkMode ? 'bg-gradient-to-b from-slate-900/50 to-slate-950' : 'bg-gradient-to-b from-slate-50 to-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <h2 className="text-4xl sm:text-5xl font-bold mb-6">Why Choose TechVerse?</h2>
              <p className={`text-lg mb-6 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                We're not just developers—we're your technology partners. With over a decade of experience, we've helped hundreds of businesses transform their digital presence.
              </p>
              <div className="space-y-4">
                {['Expert team of developers and designers', 'Cutting-edge technology and best practices', 'Dedicated support and maintenance', 'Transparent communication and timely delivery'].map((point, idx) => (
                  <motion.div key={idx} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-cyan-400" />
                    <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>{point}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="grid grid-cols-2 gap-6">
              {[
                { number: '500+', label: 'Projects Completed' },
                { number: '100+', label: 'Happy Clients' },
                { number: '50+', label: 'Team Members' },
                { number: '10+', label: 'Years Experience' }
              ].map((stat, idx) => (
                <div key={idx} className={`p-6 rounded-xl text-center transition-colors duration-300 ${darkMode ? 'border border-cyan-500/20 bg-slate-900/50' : 'border border-slate-200 bg-white shadow-sm'}`}>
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
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">What Our Clients Say</h2>
              <p className={`text-xl max-w-2xl mx-auto ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                Real feedback from businesses we've helped transform
              </p>
            </motion.div>

            <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-3 gap-6">
              {testimonials.map((testimonial, idx) => (
                <motion.div key={idx} variants={itemVariants} className={`p-6 rounded-xl transition duration-300 ${darkMode ? 'border border-cyan-500/20 bg-slate-900/50 hover:border-cyan-500/50' : 'border border-slate-200 bg-white hover:border-cyan-500/50 shadow-sm'}`}>
                  <div className="flex items-center gap-4 mb-4">
                    <img src={testimonial.img} alt={testimonial.name} className={`w-12 h-12 rounded-full ${darkMode ? 'border border-cyan-500/30' : 'border border-cyan-500/50'}`} />
                    <div>
                      <h4 className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{testimonial.name}</h4>
                      <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>{testimonial.role}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className={`italic ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>"{testimonial.text}"</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`py-20 transition-colors duration-300 ${darkMode ? 'bg-slate-950' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Get a Free Consultation</h2>
            <p className={`text-xl max-w-2xl mx-auto ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              Let's discuss how we can help transform your business
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            <motion.form initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} onSubmit={(e) => e.preventDefault()} className={`p-8 rounded-xl transition-colors duration-300 ${darkMode ? 'border border-cyan-500/20 bg-slate-900/50' : 'border border-slate-200 bg-white shadow-sm'}`}>
              <div className="space-y-4">
                <div>
                  <label className={`block text-sm font-semibold mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Full Name</label>
                  <input type="text" placeholder="Your name" className={`w-full px-4 py-3 rounded-lg focus:border-cyan-500 focus:outline-none transition ${darkMode ? 'bg-slate-900 border border-slate-700 text-white' : 'bg-white border border-slate-300 text-slate-900'}`} />
                </div>
                <div>
                  <label className={`block text-sm font-semibold mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Email Address</label>
                  <input type="email" placeholder="your@email.com" className={`w-full px-4 py-3 rounded-lg focus:border-cyan-500 focus:outline-none transition ${darkMode ? 'bg-slate-900 border border-slate-700 text-white' : 'bg-white border border-slate-300 text-slate-900'}`} />
                </div>
                <div>
                  <label className={`block text-sm font-semibold mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Project Details</label>
                  <textarea rows="4" placeholder="Tell us about your project..." className={`w-full px-4 py-3 rounded-lg focus:border-cyan-500 focus:outline-none transition resize-none ${darkMode ? 'bg-slate-900 border border-slate-700 text-white' : 'bg-white border border-slate-300 text-slate-900'}`} />
                </div>
                <button type="submit" className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition duration-300">
                  Send Message
                </button>
              </div>
            </motion.form>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                  <Mail size={24} className="text-white" />
                </div>
                <div>
                  <h3 className={`font-semibold mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Email</h3>
                  <p className={darkMode ? 'text-slate-400' : 'text-slate-600'}>hello@techverse.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                  <Phone size={24} className="text-white" />
                </div>
                <div>
                  <h3 className={`font-semibold mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Phone</h3>
                  <p className={darkMode ? 'text-slate-400' : 'text-slate-600'}>+91 (555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                  <MapPin size={24} className="text-white" />
                </div>
                <div>
                  <h3 className={`font-semibold mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Location</h3>
                  <p className={darkMode ? 'text-slate-400' : 'text-slate-600'}>Bangalore, India</p>
                </div>
              </div>

              <div className={`pt-8 transition-colors duration-300 ${darkMode ? 'border-t border-slate-800' : 'border-t border-slate-200'}`}>
                <h3 className={`font-semibold mb-4 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Follow Us</h3>
                <div className="flex gap-4">
                  {[Github, Linkedin, Twitter].map((Icon, idx) => (
                    <a key={idx} href="#" className={`w-10 h-10 rounded-lg flex items-center justify-center transition ${darkMode ? 'border border-cyan-500/30 hover:bg-cyan-500/10' : 'border border-slate-300 hover:bg-slate-100'}`}>
                      <Icon size={20} className={darkMode ? 'text-cyan-400' : 'text-cyan-600'} />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
