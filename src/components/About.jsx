import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import profilePic from '../assets/profile-pic.jpeg'

const techStack = [
  'HTML', 'CSS', 'JavaScript', 'Python', 'MySQL', 'Docker', 'GitHub', 'VS Code'
]

function SectionLabel({ children }) {
  return (
    <p className="text-xs text-amber-500 uppercase tracking-widest font-semibold mb-4">{children}</p>
  )
}

// Image Card with Tilt, Spotlight, and Scanning Line Effect
function ImageCard() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 })
  const cardRef = useRef(null)

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    
    setTilt({
      x: (y - 0.5) * 20,
      y: (x - 0.5) * -20
    })
    setMousePosition({ x: x * 100, y: y * 100 })
  }

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 })
    setMousePosition({ x: 50, y: 50 })
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="relative z-10 w-full"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{ 
          rotateX: tilt.x, 
          rotateY: tilt.y,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
        className="interactive-element w-full"
      >
        <div className="aspect-[4/5] w-full max-w-xs sm:max-w-md mx-auto relative group shadow-2xl rounded-2xl overflow-hidden border border-white/10 bg-zinc-900">
          {/* Spotlight effect */}
          <div 
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-20"
            style={{
              background: `radial-gradient(600px circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(245,158,11,0.15), transparent 40%)`
            }}
          />
          
          {/* Your Image Goes Here - Replace src with your photo */}
          <img 
            src={profilePic}
            alt="Rakhi Raj" 
            className="w-full h-full object-cover relative z-10 transition-transform duration-700 group-hover:scale-105"
            onError={(e) => {
              // Fallback to placeholder if image fails to load
              e.target.style.display = 'none'
              e.target.nextSibling.style.display = 'flex'
            }}
          />
          <div className="hidden w-full h-full bg-gradient-to-br from-zinc-800 via-zinc-900 to-zinc-800 items-center justify-center relative z-10">
            <div className="text-center">
              <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-amber-400/30 to-amber-600/30 border-2 border-amber-500/40 flex items-center justify-center">
                <span className="text-5xl font-bold text-amber-400/80">R</span>
              </div>
              <p className="text-zinc-500 text-sm">Rakhi Raj</p>
            </div>
          </div>
          
          {/* Subtle gradient overlay at the bottom */}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent z-20 opacity-80 pointer-events-none" />
          
          {/* Scanning Line Effect */}
          <motion.div 
            animate={{ top: ['0%', '100%', '0%'] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute left-0 w-full h-1 bg-amber-500/50 shadow-[0_0_10px_rgba(245,158,11,0.5)] opacity-50 z-30 pointer-events-none"
          />
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="py-24 lg:py-32 bg-zinc-950 relative overflow-hidden">
      {/* Animated Grid Background */}
      <div
        className="absolute inset-0 animate-grid-drift opacity-50"
        style={{
          backgroundImage: `linear-gradient(rgba(245,158,11,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,0.03) 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
        }}
      />
      
      {/* Ambient Glow Orbs */}
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full blur-[120px] opacity-30" style={{ background: 'rgba(245,158,11,0.1)' }} />
      <div className="absolute bottom-0 left-1/4 w-[300px] h-[300px] rounded-full blur-[100px] opacity-20" style={{ background: 'rgba(249,115,22,0.08)' }} />
      
      {/* Floating Decorative Shapes */}
      <motion.div 
        animate={{ y: [0, -15, 0], rotate: [0, 180, 360] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
        className="absolute top-[20%] right-[10%] w-3 h-3 border border-amber-500/30 rotate-45" 
      />
      <motion.div 
        animate={{ y: [0, 10, 0], scale: [1, 1.3, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[60%] right-[20%] w-2 h-2 bg-amber-500/20 rounded-full" 
      />
      <motion.div 
        animate={{ x: [0, 10, 0], y: [0, -10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-[30%] left-[5%] w-4 h-4 border border-zinc-700/40 rounded-full" 
      />

      <div className="max-w-6xl mx-auto px-6 lg:px-8 relative z-10">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Animated Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="order-2 lg:order-1"
          >
            <ImageCard />
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="order-1 lg:order-2"
          >
            <SectionLabel>About Me</SectionLabel>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-100 leading-tight mb-8">
              Turning ideas into<br />
              <span
                style={{
                  background: 'linear-gradient(to right, #fbbf24, #fb923c)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                digital reality
              </span>
            </h2>
            
            <div className="space-y-5 text-zinc-400 leading-relaxed mb-10">
              <p>
                I am a passionate computer science student currently studying for my <span className="text-zinc-200 font-medium">Master of Computer Applications (M.C.A.)</span>. Having recently completed my B.C.A., my journey in tech is driven by a deep curiosity about software development and creating practical, user-centric solutions.
              </p>
              <p>
                I specialize in <span className="text-zinc-200 font-medium">frontend and backend technologies</span> including Python, JavaScript, HTML/CSS, and databases. When I'm not studying or building projects, you'll find me exploring tools like Docker, pushing code to GitHub, or diving into continuous learning to sharpen my technical expertise.
              </p>
            </div>

            {/* Tech I Love */}
            <div className="mb-6">
              <p className="text-xs text-zinc-500 uppercase tracking-widest font-medium mb-4">Tech I Love</p>
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech, i) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.06 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs font-medium hover:border-amber-500/30 hover:text-amber-400 transition-all duration-200 cursor-default"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
