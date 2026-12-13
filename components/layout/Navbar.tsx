'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { createClient } from '@/lib/supabase'
import type { User } from '@supabase/supabase-js'
import ClyraLogo from './ClyraLogo'

const links = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Work', href: '/work' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [user, setUser] = useState<User | null>(null)
  const pathname = usePathname()
  const supabase = createClient()

  // Get initial user and set up real-time auth listener
  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
    })

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [supabase.auth])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const navStyle = {
    background: `rgba(255, 255, 255, ${scrolled ? 0.85 : 0.55})`,
    backdropFilter: `blur(${scrolled ? '28px' : '20px'}) saturate(180%)`,
    WebkitBackdropFilter: `blur(${scrolled ? '28px' : '20px'}) saturate(180%)`,
    border: '1px solid rgba(255, 255, 255, 0.70)',
    boxShadow: scrolled ? '0 12px 40px rgba(0, 0, 0, 0.12)' : '0 8px 32px rgba(0, 0, 0, 0.10)',
    width: scrolled ? '82vw' : '88vw',
    padding: scrolled ? '10px 24px' : '14px 28px',
    transition: 'width 0.35s ease, padding 0.35s ease, background 0.3s ease',
  }

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/'
    }
    return pathname.startsWith(href)
  }

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        style={navStyle}
        className="fixed top-4 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between max-w-[1200px] min-w-[320px] rounded-full"
      >
        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <ClyraLogo size={30} showWordmark={true} />
        </Link>

        {/* Centered nav links */}
        <div className="hidden md:flex items-center gap-7 absolute left-1/2 -translate-x-1/2">
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              className={
                isActive(l.href)
                  ? 'text-[#141210] font-semibold text-sm underline decoration-[#f6c344] decoration-2 underline-offset-8 transition-colors'
                  : 'text-gray-600 font-medium text-sm hover:text-[#141210] transition-colors'
              }
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          {user ? (
            <Link
              href="/dashboard"
              className="hidden md:block text-sm font-medium text-gray-700 hover:text-[#141210] transition-colors"
            >
              Dashboard
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden md:block text-sm font-medium text-gray-700 hover:text-[#141210] transition-colors"
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="hidden md:block border-2 border-[#141210] text-[#141210] hover:bg-[#141210] hover:text-white rounded-full px-[18px] py-1.5 text-sm font-semibold transition-colors"
              >
                Sign Up
              </Link>
            </>
          )}
          
          <Link
            href="/contact"
            className="hidden md:block bg-[#141210] hover:bg-[#2a2724] text-white rounded-full px-5 py-2 text-sm font-semibold transition-colors"
          >
            Get Started
          </Link>

          {/* Hamburger - mobile only */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-1"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <span className="w-5 h-0.5 bg-gray-800"></span>
            <span className="w-5 h-0.5 bg-gray-800"></span>
            <span className="w-5 h-0.5 bg-gray-800"></span>
          </button>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-white flex flex-col items-center justify-center gap-6"
          >
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-5 right-5 text-2xl text-gray-400 hover:text-gray-700"
            >
              ✕
            </button>
            {links.map(l => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="text-xl font-medium text-gray-800 hover:text-[#141210]"
              >
                {l.label}
              </Link>
            ))}
            <div className="flex flex-col items-center gap-3 mt-4 w-full px-10">
              {user ? (
                <Link
                  href="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center bg-[#141210] hover:bg-[#141210] text-white rounded-full px-6 py-2.5 font-medium transition-colors"
                >
                  Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="text-base font-medium text-gray-600 hover:text-gray-900"
                  >
                    Login
                  </Link>
                  <Link
                    href="/signup"
                    onClick={() => setMobileOpen(false)}
                    className="w-full text-center bg-[#141210] hover:bg-[#141210] text-white rounded-full px-6 py-2.5 font-medium transition-colors"
                  >
                    Sign Up
                  </Link>
                </>
              )}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="w-full text-center bg-gray-900 hover:bg-gray-800 text-white rounded-full px-6 py-2.5 font-medium transition-colors"
              >
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
