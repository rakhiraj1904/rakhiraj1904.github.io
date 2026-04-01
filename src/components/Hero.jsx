import { motion } from 'framer-motion'
import { Github, Linkedin, ArrowDown, Sparkles, FileText } from 'lucide-react'

const socials = [
  { icon: Github, href: 'https://github.com/rakhiraj1904' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/rakhi-raj-b052233b7' },
]

export default function Hero() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-zinc-950">
      {/* Animated Grid Background */}
      <div
        className="absolute inset-0 animate-grid-drift"
        style={{
          backgroundImage: `linear-gradient(rgba(245,158,11,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,0.02) 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
        }}
      />

      {/* Ambient Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full blur-[100px] animate-pulse" style={{ background: 'rgba(245,158,11,0.08)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full blur-[120px] animate-pulse" style={{ background: 'rgba(249,115,22,0.05)', animationDelay: '1s' }} />

      {/* Decorative Shapes with Animation */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute top-[15%] right-[15%] w-4 h-4 border border-amber-500/20 rotate-45" 
      />
      <motion.div 
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[60%] left-[10%] w-3 h-3 bg-amber-500/10 rounded-full" 
      />
      <motion.div 
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[30%] left-[20%] w-6 h-6 border border-zinc-700/30 rounded-full" 
      />
      <motion.div 
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-[20%] right-[25%] w-2 h-2 bg-amber-400/15 rounded-full" 
      />
      <motion.div 
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        className="absolute top-[45%] right-[8%] w-5 h-5 border border-zinc-600/20 rotate-12" 
      />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 py-32">
        <div className="max-w-3xl">
          {/* Availability Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900/80 border border-zinc-800 mb-8 backdrop-blur-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="text-sm text-zinc-400">Available for new opportunities</span>
            </div>
          </motion.div>

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="overflow-hidden"
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-zinc-100 tracking-tight leading-[1.1]">
              <span>
                <span className="inline-block mr-[0.3em]">Hi,</span>
                <span className="inline-block mr-[0.3em]">I'm</span>
              </span>
              <br />
              <span
                className="inline-block"
                style={{
                  background: 'linear-gradient(to right, #fbbf24, #fb923c, #fcd34d)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Rakhi Raj
              </span>
              <span className="text-zinc-500 animate-pulse">.</span>
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <p className="mt-4 text-xl sm:text-2xl text-zinc-500 font-medium flex items-center gap-3">
              <span className="inline-block w-10 h-[2px] bg-amber-500" />
              Software Developer
            </p>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-6 text-lg text-zinc-400 leading-relaxed max-w-xl"
          >
            I craft digital experiences that merge clean code with thoughtful design.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <button
              onClick={scrollToContact}
              className="group bg-amber-500 hover:bg-amber-400 text-zinc-950 font-medium px-7 py-4 text-base rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/25 relative overflow-hidden flex items-center gap-2"
            >
              <Sparkles size={18} />
              <span>Get in Touch</span>
            </button>
            <button className="border border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:text-zinc-100 px-7 py-4 text-base rounded-xl transition-all duration-300 bg-transparent hover:border-zinc-600 font-medium flex items-center gap-2">
              <FileText size={18} />
              <span>Resume</span>
            </button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-12"
          >
            <div className="flex items-center gap-4">
              <p className="text-xs text-zinc-600 uppercase tracking-widest font-medium">Find me on</p>
              <span className="w-8 h-[1px] bg-zinc-700" />
              <div className="flex items-center gap-3">
                {socials.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-10 h-10 rounded-lg border border-zinc-800 bg-zinc-900/50 flex items-center justify-center text-zinc-500 hover:text-zinc-200 hover:border-zinc-600 hover:bg-zinc-800 transition-all duration-200"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-zinc-600 uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={14} className="text-zinc-600" />
        </motion.div>
      </motion.div>
    </section>
  )
}
