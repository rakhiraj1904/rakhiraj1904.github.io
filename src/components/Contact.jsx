import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Phone, MapPin, Send } from 'lucide-react'

const contactInfo = [
  { icon: Mail, label: 'EMAIL', value: 'rakhiraj1907@gmail.com', href: 'mailto:rakhiraj1907@gmail.com' },
  { icon: Phone, label: 'PHONE', value: '+91 96459 13532', href: 'tel:+919645913532' },
  { icon: MapPin, label: 'LOCATION', value: 'Alappuzha, Kerala, India', href: 'https://www.google.com/maps?q=Alappuzha,+Kerala,+India' },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormState({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="py-24 lg:py-32 bg-zinc-950 relative overflow-hidden">
      {/* Dot Grid Pattern */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(245,158,11,0.15) 1px, transparent 1px)`,
          backgroundSize: '32px 32px',
        }}
      />
      
      {/* Gradient Mesh */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full blur-[150px]" style={{ background: 'rgba(245,158,11,0.05)' }} />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full blur-[120px]" style={{ background: 'rgba(251,146,60,0.04)' }} />
      </div>
      
      {/* Animated Connection Lines */}
      <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none">
        <motion.line
          x1="10%" y1="20%" x2="30%" y2="40%"
          stroke="rgba(245,158,11,0.3)"
          strokeWidth="1"
          animate={{ pathLength: [0, 1, 0], opacity: [0, 0.5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.line
          x1="70%" y1="30%" x2="90%" y2="60%"
          stroke="rgba(245,158,11,0.3)"
          strokeWidth="1"
          animate={{ pathLength: [0, 1, 0], opacity: [0, 0.5, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
        <motion.line
          x1="20%" y1="80%" x2="50%" y2="70%"
          stroke="rgba(245,158,11,0.2)"
          strokeWidth="1"
          animate={{ pathLength: [0, 1, 0], opacity: [0, 0.3, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
        />
      </svg>
      
      {/* Floating Elements */}
      <motion.div 
        animate={{ y: [0, -10, 0], rotate: [0, 45, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[25%] right-[15%] w-4 h-4 border border-amber-500/20 rotate-45" 
      />
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-[30%] left-[10%] w-3 h-3 bg-amber-500/20 rounded-full" 
      />

      <div className="max-w-6xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs text-amber-500 uppercase tracking-widest font-semibold mb-4">Contact</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-100 leading-tight mb-4">
            Let's Work Together
          </h2>
          <p className="text-zinc-400 text-lg mb-12 max-w-xl">
            Have a project in mind or just want to chat? I'd love to hear from you.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="space-y-6"
            >
              {contactInfo.map(({ icon: Icon, label, value, href }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  initial={{ opacity: 0, y: 15 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                  className="flex items-start gap-4 p-5 rounded-xl bg-zinc-900/60 border border-zinc-800/60 hover:border-zinc-700 transition-all duration-200 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0 group-hover:bg-amber-500/20 transition-colors duration-200">
                    <Icon size={16} className="text-amber-400" />
                  </div>
                  <div>
                    <p className="text-xs text-zinc-600 uppercase tracking-widest font-semibold mb-1">{label}</p>
                    <p className="text-zinc-300 text-sm font-medium">{value}</p>
                  </div>
                </motion.a>
              ))}
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs text-zinc-500 uppercase tracking-widest mb-2 font-medium">Name</label>
                  <input
                    type="text"
                    placeholder="Your name"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full bg-zinc-900/60 border border-zinc-800 rounded-xl px-4 py-3.5 text-sm text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-amber-500/50 focus:bg-zinc-900 transition-all duration-200"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-500 uppercase tracking-widest mb-2 font-medium">Email</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full bg-zinc-900/60 border border-zinc-800 rounded-xl px-4 py-3.5 text-sm text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-amber-500/50 focus:bg-zinc-900 transition-all duration-200"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-500 uppercase tracking-widest mb-2 font-medium">Message</label>
                  <textarea
                    rows={5}
                    placeholder="Tell me about your project..."
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full bg-zinc-900/60 border border-zinc-800 rounded-xl px-4 py-3.5 text-sm text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-amber-500/50 focus:bg-zinc-900 transition-all duration-200 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold py-4 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-amber-500/20 text-sm"
                >
                  {submitted ? (
                    <span>Message Sent! ✓</span>
                  ) : (
                    <>
                      <Send size={15} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
