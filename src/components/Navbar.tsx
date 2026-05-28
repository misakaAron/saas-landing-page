import { useState, useEffect } from 'react'
import { Menu, X, Zap } from 'lucide-react'

const links = ['Features', 'Pricing', 'Testimonials', 'FAQ']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'glass shadow-sm' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center space-x-2 text-xl font-bold">
          <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="gradient-text">FlowAI</span>
        </a>

        <div className="hidden md:flex items-center space-x-8">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} className="text-gray-600 hover:text-gray-900 transition-colors font-medium">
              {l}
            </a>
          ))}
          <a href="#pricing" className="gradient-bg text-white px-6 py-2.5 rounded-full font-medium hover:opacity-90 transition-opacity">
            Get Started
          </a>
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden glass border-t px-6 py-4 space-y-3">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} className="block text-gray-600 font-medium" onClick={() => setOpen(false)}>
              {l}
            </a>
          ))}
          <a href="#pricing" className="block gradient-bg text-white text-center px-6 py-2.5 rounded-full font-medium" onClick={() => setOpen(false)}>
            Get Started
          </a>
        </div>
      )}
    </nav>
  )
}