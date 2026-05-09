'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Classes', href: '#classes' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <motion.nav
        style={{
          backgroundColor: scrolled ? 'rgba(22, 28, 44, 0.95)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
          transition: 'background-color 400ms ease, backdrop-filter 400ms ease',
        }}
        className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-5 flex items-center justify-between"
      >
        {/* Logo */}
        <motion.a
          href="/"
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', lineHeight: 1 }}
        >
          <span style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--color-cream)',
            fontStyle: 'italic',
            fontSize: '1.6rem',
            fontWeight: 400,
            lineHeight: 1,
          }}>
            Maya&apos;s
          </span>
          <span style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--color-cream)',
            fontSize: '0.58rem',
            fontWeight: 300,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            lineHeight: 1,
            marginTop: '3px',
          }}>
            Yoga Studio
          </span>
        </motion.a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.1, ease: 'easeOut' }}
              whileHover="hovered"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--color-cream)',
                fontSize: '0.68rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                display: 'inline-flex',
                flexDirection: 'column',
                cursor: 'pointer',
              }}
            >
              {link.label}
              <motion.span
                variants={{ hovered: { scaleX: 1 }, initial: { scaleX: 0 } }}
                initial="initial"
                transition={{ duration: 0.3, ease: 'easeOut' }}
                style={{
                  display: 'block',
                  height: '1px',
                  backgroundColor: 'var(--color-gold)',
                  transformOrigin: 'left center',
                  marginTop: '3px',
                }}
              />
            </motion.a>
          ))}

          {/* WhatsApp CTA */}
          <motion.a
            href="https://wa.me/2205239052"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.55, ease: 'easeOut' }}
            whileTap={{ scale: 0.96, rotateX: 4 }}
            className="navbar-pulse"
            style={{
              backgroundColor: 'var(--color-terracotta)',
              color: 'var(--color-cream)',
              fontFamily: 'var(--font-body)',
              fontSize: '0.72rem',
              letterSpacing: '0.08em',
              padding: '0.6rem 1.4rem',
              borderRadius: '9999px',
              textDecoration: 'none',
              fontWeight: 500,
              display: 'inline-block',
              perspective: '800px',
              cursor: 'pointer',
            }}
          >
            Book via WhatsApp
          </motion.a>
        </div>

        {/* Hamburger — mobile only */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className="md:hidden"
          style={{
            background: 'none',
            border: 'none',
            padding: 0,
            cursor: 'pointer',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', width: '22px' }}>
            <motion.span
              initial={{ rotate: 0, y: 0 }}
              animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
              style={{
                display: 'block',
                height: '1.5px',
                backgroundColor: 'var(--color-cream)',
                borderRadius: '2px',
                transformOrigin: 'center',
              }}
            />
            <motion.span
              initial={{ opacity: 1, scaleX: 1 }}
              animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.2 }}
              style={{
                display: 'block',
                height: '1.5px',
                backgroundColor: 'var(--color-cream)',
                borderRadius: '2px',
              }}
            />
            <motion.span
              initial={{ rotate: 0, y: 0 }}
              animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
              style={{
                display: 'block',
                height: '1.5px',
                backgroundColor: 'var(--color-cream)',
                borderRadius: '2px',
                transformOrigin: 'center',
              }}
            />
          </div>
        </button>
      </motion.nav>

      {/* Mobile full-screen overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            className="fixed inset-0 md:hidden flex flex-col items-center justify-center gap-10"
            style={{ backgroundColor: 'var(--color-navy)', zIndex: 40 }}
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.06 * i, ease: [0.25, 0.1, 0.25, 1], duration: 0.4 }}
                style={{
                  fontFamily: 'var(--font-display)',
                  color: 'var(--color-cream)',
                  fontSize: '2.4rem',
                  fontStyle: 'italic',
                  textDecoration: 'none',
                  letterSpacing: '0.04em',
                  cursor: 'pointer',
                }}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="https://wa.me/2205239052"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, ease: 'easeOut' }}
              whileTap={{ scale: 0.96 }}
              className="navbar-pulse"
              style={{
                backgroundColor: 'var(--color-terracotta)',
                color: 'var(--color-cream)',
                fontFamily: 'var(--font-body)',
                fontSize: '0.9rem',
                letterSpacing: '0.08em',
                padding: '0.85rem 2.4rem',
                borderRadius: '9999px',
                textDecoration: 'none',
                fontWeight: 500,
                marginTop: '0.5rem',
                cursor: 'pointer',
              }}
            >
              Book via WhatsApp
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
