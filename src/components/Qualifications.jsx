import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Briefcase, GraduationCap } from 'lucide-react'
import { useMagicBentoCard, GlobalSpotlight } from './MagicBento'

const experience = [
]

const education = [
  {
    title: 'M.C.A. Computer Science',
    period: '2025 — Present',
    company: 'Lourdes Matha College of Science and Technology, Kuttichal',
    desc: 'Currently Studying a MCA degree, specializing in computer applications, software development, and information technology principles.',
  },
  {
    title: 'B.C.A. Computer Science',
    period: '2022 — 2025',
    company: 'IHRD College of Applied Science, Karthikappally',
    desc: 'Currently pursuing a BCA degree, specializing in computer applications, software development, and information technology principles.',
  },
]

function TimelineItem({ item, index, inView }) {
  const cardRef = useMagicBentoCard({
    enableTilt: true,
    enableMagnetism: false,
    clickEffect: true,
    enableParticles: true,
    glowColor: '245, 158, 11',
    particleCount: 10,
    disableAnimations: false
  })

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      className="relative pl-8 pb-8 last:pb-0 group"
    >
      {/* Vertical line */}
      <div className="absolute left-0 top-1 bottom-0 w-px bg-zinc-800 group-last:hidden" />
      {/* Dot */}
      <div className="absolute left-[-4px] top-1 w-2.5 h-2.5 rounded-full bg-amber-500/40 border border-amber-500/60 group-hover:bg-amber-500/70 transition-colors duration-200" />
      
      <div 
        ref={cardRef}
        className="p-5 rounded-xl bg-zinc-900/40 border border-zinc-800/60 hover:border-zinc-700/80 hover:bg-zinc-900/70 transition-all duration-200 magic-bento-card magic-bento-card--border-glow particle-container"
        style={{ '--glow-color': '245, 158, 11' }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 justify-between mb-2">
          <h4 className="text-zinc-100 font-semibold text-sm">{item.title}</h4>
          <span className="text-xs text-zinc-600 shrink-0">{item.period}</span>
        </div>
        <p className="text-amber-500/80 text-xs font-medium mb-3">{item.company}</p>
        <p className="text-zinc-500 text-sm leading-relaxed">{item.desc}</p>
      </div>
    </motion.div>
  )
}

export default function Qualifications() {
  const availableTabs = []
  if (experience.length > 0) availableTabs.push('Experience')
  if (education.length > 0) availableTabs.push('Education')

  const defaultTab = availableTabs.length > 0 ? availableTabs[0] : 'Experience'
  const [activeTab, setActiveTab] = useState(defaultTab)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const items = activeTab === 'Experience' ? experience : education

  return (
    <section id="qualifications" className="py-24 lg:py-32 bg-zinc-950 relative overflow-hidden bento-section">
      {/* Subtle Grid Background */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `linear-gradient(rgba(245,158,11,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,0.02) 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }}
      />
      
      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] rounded-full blur-[150px] opacity-20" style={{ background: 'rgba(245,158,11,0.1)' }} />
      <div className="absolute bottom-1/4 right-0 w-[350px] h-[350px] rounded-full blur-[120px] opacity-15" style={{ background: 'rgba(251,146,60,0.08)' }} />
      
      {/* Floating Decorative Elements */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute top-[15%] right-[12%] w-5 h-5 border border-amber-500/15 rotate-45" 
      />
      <motion.div 
        animate={{ y: [0, -12, 0], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[50%] left-[8%] w-2 h-2 bg-amber-500/25 rounded-full" 
      />
      <motion.div 
        animate={{ scale: [1, 1.3, 1], rotate: [0, 180, 360] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
        className="absolute bottom-[25%] right-[8%] w-3 h-3 border border-zinc-600/20 rounded-full" 
      />

      <GlobalSpotlight 
        gridRef={ref} 
        enabled={true}
        spotlightRadius={400}
        glowColor="245, 158, 11"
      />
      <div className="max-w-6xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs text-amber-500 uppercase tracking-widest font-semibold mb-4">Qualifications</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-100 leading-tight mb-12">
            My journey<br />
            <span
              style={{
                background: 'linear-gradient(to right, #fbbf24, #fb923c)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              so far
            </span>
          </h2>

          {/* Tabs */}
          {availableTabs.length > 0 && (
            <div className="flex gap-2 mb-10">
              {availableTabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    activeTab === tab
                      ? 'bg-zinc-800 text-zinc-100 border border-zinc-700'
                      : 'text-zinc-500 hover:text-zinc-300 border border-transparent hover:border-zinc-800'
                  }`}
                >
                  {tab === 'Experience' ? <Briefcase size={15} /> : <GraduationCap size={15} />}
                  {tab}
                </button>
              ))}
            </div>
          )}

          {/* Timeline */}
          <div className="max-w-2xl">
            {items.length > 0 ? (
              items.map((item, i) => (
                <TimelineItem key={item.title} item={item} index={i} inView={inView} />
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="p-8 flex flex-col items-center justify-center text-center rounded-2xl bg-zinc-900/40 border border-zinc-800/60 transition-all magic-bento-card mt-6"
                style={{ '--glow-color': '245, 158, 11' }}
              >
                <div className="w-12 h-12 rounded-full bg-zinc-800/50 flex items-center justify-center mb-4 text-zinc-500">
                  {activeTab === 'Experience' ? <Briefcase size={24} /> : <GraduationCap size={24} />}
                </div>
                <h3 className="text-zinc-300 font-medium mb-2">No {activeTab.toLowerCase()} listed yet</h3>
                <p className="text-sm text-zinc-500 max-w-sm">
                  Check back later as I continue my journey and add new milestones to this section.
                </p>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
