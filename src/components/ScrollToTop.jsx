import { useState, useEffect } from 'react'
import { ChevronUp } from 'lucide-react'

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <button
      onClick={scrollTop}
      aria-label="Scroll to top"
      className={`
        fixed bottom-6 right-6 z-50
        w-11 h-11 rounded-full
        bg-amber-500/20 border border-amber-500/40
        backdrop-blur-md
        flex items-center justify-center
        text-amber-400
        shadow-[0_0_20px_rgba(245,158,11,0.3)]
        hover:bg-amber-500/40 hover:shadow-[0_0_30px_rgba(245,158,11,0.6)] hover:border-amber-500/80
        hover:-translate-y-1
        transition-all duration-300
        ${visible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'}
      `}
    >
      <ChevronUp size={20} strokeWidth={2.5} />
    </button>
  )
}

export default ScrollToTop
