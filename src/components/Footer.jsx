import { Link } from 'react-router-dom'

export default function Footer({ darkMode }) {
  return (
    <footer className={`py-12 transition-colors duration-300 ${
      darkMode 
        ? 'border-t border-slate-800 bg-slate-950' 
        : 'border-t border-slate-200 bg-white'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent mb-4">
              TechVerse Solutions
            </h3>
            <p className={`text-sm ${
              darkMode ? 'text-slate-400' : 'text-slate-600'
            }`}>Empowering Businesses with AI and Innovation.</p>
          </div>
          <div>
            <h4 className={`font-semibold mb-4 ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}>Services</h4>
            <ul className={`space-y-2 text-sm ${
              darkMode ? 'text-slate-400' : 'text-slate-600'
            }`}>
              <li><Link to="/services" className="hover:text-cyan-400 transition">Web Development</Link></li>
              <li><Link to="/services" className="hover:text-cyan-400 transition">Mobile Apps</Link></li>
              <li><Link to="/services" className="hover:text-cyan-400 transition">AI Chatbots</Link></li>
              <li><Link to="/services" className="hover:text-cyan-400 transition">Automation</Link></li>
            </ul>
          </div>
          <div>
            <h4 className={`font-semibold mb-4 ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}>Company</h4>
            <ul className={`space-y-2 text-sm ${
              darkMode ? 'text-slate-400' : 'text-slate-600'
            }`}>
              <li><Link to="/about" className="hover:text-cyan-400 transition">About Us</Link></li>
              <li><Link to="/projects" className="hover:text-cyan-400 transition">Portfolio</Link></li>
              <li><Link to="/contact" className="hover:text-cyan-400 transition">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className={`font-semibold mb-4 ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}>Legal</h4>
            <ul className={`space-y-2 text-sm ${
              darkMode ? 'text-slate-400' : 'text-slate-600'
            }`}>
              <li><a href="#" className="hover:text-cyan-400 transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className={`pt-8 text-center text-sm transition-colors duration-300 ${
          darkMode 
            ? 'border-t border-slate-800 text-slate-500' 
            : 'border-t border-slate-200 text-slate-500'
        }`}>
          <p>© 2025 TechVerse Solutions. All rights reserved. | Empowering Businesses with AI and Innovation.</p>
        </div>
      </div>
    </footer>
  )
}
