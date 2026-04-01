import { Github, Linkedin, Heart } from 'lucide-react'
import { motion } from 'framer-motion'

const links = ['About', 'Qualifications', 'Skills', 'Contact']
const socials = [
  { icon: Github, href: 'https://github.com/rakhiraj1904' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/rakhi-raj-b052233b7' },
]

export default function Footer() {
  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-zinc-950 border-t border-zinc-800/60 py-12 relative overflow-hidden">
      {/* Subtle Gradient Line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />
      
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-[150px] opacity-10" style={{ background: 'rgba(245,158,11,0.15)' }} />
      
      {/* Floating Dots */}
      <motion.div 
        animate={{ y: [0, -5, 0], opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[30%] left-[10%] w-1.5 h-1.5 bg-amber-500/20 rounded-full" 
      />
      <motion.div 
        animate={{ y: [0, 5, 0], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute top-[50%] right-[15%] w-1 h-1 bg-amber-500/20 rounded-full" 
      />

      <div className="max-w-6xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                <span className="text-amber-400 font-bold text-xs">R</span>
              </div>
              <span className="text-base font-semibold text-zinc-100">
                Rakhi<span className="text-amber-400">.dev</span>
              </span>
            </a>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Building digital experiences with clean code and thoughtful design.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-xs text-zinc-600 uppercase tracking-widest font-semibold mb-4">Quick Links</p>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link}>
                  <button
                    onClick={() => scrollTo(link)}
                    className="text-sm text-zinc-500 hover:text-amber-400 transition-colors duration-200"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <p className="text-xs text-zinc-600 uppercase tracking-widest font-semibold mb-4">Connect</p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-9 h-9 rounded-lg border border-zinc-800 bg-zinc-900/50 flex items-center justify-center text-zinc-500 hover:text-zinc-200 hover:border-zinc-600 hover:bg-zinc-800 transition-all duration-200"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-zinc-800/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-zinc-600 text-xs">© 2026 Rakhi Raj. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
