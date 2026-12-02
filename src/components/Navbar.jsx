import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { RoyalCrest } from './decor/Ornaments'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const reduceMotion = useReducedMotion()

  const navItems = [
    { id: 'home', name: 'Trang chủ', href: '#home' },
    { id: 'about', name: 'Giới thiệu', href: '#about' },
    { id: 'experience', name: 'Kinh nghiệm', href: '#experience' },
    { id: 'portfolio', name: 'Dự án', href: '#portfolio' },
    { id: 'contact', name: 'Liên hệ', href: '#contact' },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean)
    if (!sections.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-42% 0px -52% 0px' }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,box-shadow] duration-500 ${
        scrolled
          ? 'bg-[#0E101C]/96 border-b border-champagne/25 shadow-[0_12px_40px_rgba(0,0,0,0.35)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div
        className={`absolute inset-x-0 bottom-0 h-px transition-opacity duration-500 ${
          scrolled ? 'opacity-100' : 'opacity-40'
        } bg-gradient-to-r from-transparent via-champagne/40 to-transparent`}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[4.25rem]">
          <a
            href="#home"
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne/60 focus-visible:ring-offset-2 focus-visible:ring-offset-midnight rounded-sm"
          >
            <RoyalCrest className="w-7 h-8 opacity-80 group-hover:opacity-100 transition-opacity" />
            <span className="flex flex-col leading-none">
              <span className="font-script text-[1.65rem] text-champagne group-hover:text-ivory transition-colors">
                Yến Vy
              </span>
              <span className="font-sans text-[9px] tracking-[0.28em] uppercase text-champagne/45 mt-1">
                Portfolio
              </span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item, index) => {
              const isActive = active === item.id
              return (
                <motion.a
                  key={item.id}
                  href={item.href}
                  initial={reduceMotion ? false : { opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.05, duration: 0.45 }}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative font-sans text-[13px] tracking-[0.04em] transition-colors duration-300 pb-1 focus:outline-none focus-visible:text-champagne ${
                    isActive ? 'text-champagne' : 'text-night/55 hover:text-champagne'
                  }`}
                >
                  {item.name}
                  <span
                    className={`absolute -bottom-0.5 left-1/2 h-px bg-champagne/80 transition-all duration-400 ${
                      isActive ? 'w-full -translate-x-1/2' : 'w-0 -translate-x-1/2'
                    }`}
                    aria-hidden="true"
                  />
                </motion.a>
              )
            })}
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-night/80 hover:text-champagne transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne/60 rounded-sm"
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Đóng menu' : 'Mở menu'}
          >
            {isOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            className="md:hidden bg-[#0E101C] border-t border-champagne/20 overflow-hidden"
          >
            <div className="px-6 py-4 space-y-0.5">
              {navItems.map((item) => {
                const isActive = active === item.id
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`block font-display text-xl py-3 border-b border-champagne/10 last:border-0 transition-colors ${
                      isActive ? 'text-champagne' : 'text-night/75 hover:text-champagne'
                    }`}
                  >
                    {item.name}
                  </a>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navbar
