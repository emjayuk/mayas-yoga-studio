'use client'

import { motion } from 'framer-motion'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Classes', href: '#classes' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

const socialLinks = [
  { label: 'Instagram', href: 'https://instagram.com/mayayogalb' },
  { label: 'TikTok', href: 'https://tiktok.com/@gambianyogagirl' },
  { label: 'Facebook', href: 'https://facebook.com/mayasyogastudio' },
]

export default function Footer() {
  return (
    <>
      <style>{`
        .footer-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
          text-align: center;
        }
        @media (min-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr 1fr;
            text-align: left;
          }
          .footer-col-mid { text-align: center; }
          .footer-col-right { text-align: right; }
        }
        .footer-brand-rule {
          margin-left: 0;
        }
        @media (max-width: 767px) {
          .footer-brand-rule { margin: 0 auto; }
        }
        .footer-bottom {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          align-items: center;
          text-align: center;
        }
        @media (min-width: 768px) {
          .footer-bottom {
            flex-direction: row;
            justify-content: space-between;
            text-align: left;
          }
        }
        .footer-nav-link {
          display: block;
          font-family: var(--font-body);
          font-size: 0.875rem;
          font-weight: 300;
          color: rgba(250, 246, 240, 0.65);
          text-decoration: none;
          padding: 0.2rem 0;
          transition: color 0.22s ease;
          cursor: pointer;
        }
        .footer-nav-link:hover { color: rgba(250, 246, 240, 1); }
        .footer-social-link {
          display: block;
          font-family: var(--font-body);
          font-size: 0.875rem;
          font-weight: 300;
          color: rgba(250, 246, 240, 0.65);
          text-decoration: none;
          padding: 0.2rem 0;
          transition: color 0.22s ease;
          cursor: pointer;
        }
        .footer-social-link:hover { color: var(--color-terracotta); }
        .footer-wa-link {
          display: block;
          font-family: var(--font-body);
          font-size: 0.875rem;
          font-weight: 400;
          color: rgba(250, 246, 240, 0.85);
          text-decoration: none;
          padding: 0.2rem 0;
          margin-bottom: 0.75rem;
          transition: color 0.22s ease;
          cursor: pointer;
        }
        .footer-wa-link:hover { color: var(--color-terracotta); }
      `}</style>

      <footer
        style={{
          backgroundColor: '#0D1117',
          paddingTop: 'clamp(3rem, 6vh, 4.5rem)',
          paddingBottom: 'clamp(2rem, 4vh, 2.5rem)',
        }}
      >
        <div
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '0 clamp(1.5rem, 5vw, 4rem)',
          }}
        >
          {/* ── Row 1: three columns ── */}
          <div className="footer-grid" style={{ marginBottom: '2.5rem' }}>

            {/* Column 1 — Brand */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
            >
              <div style={{ marginBottom: '0.5rem' }}>
                <span style={{
                  fontFamily: 'var(--font-display)',
                  fontStyle: 'italic',
                  fontWeight: 400,
                  fontSize: '1.35rem',
                  color: 'var(--color-cream)',
                  letterSpacing: '-0.01em',
                }}>
                  Maya&apos;s
                </span>
                <span style={{
                  fontFamily: 'var(--font-body)',
                  fontWeight: 300,
                  fontSize: '0.6rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--color-cream)',
                  marginLeft: '0.5rem',
                  verticalAlign: 'middle',
                }}>
                  Yoga Studio
                </span>
              </div>
              <p style={{
                fontFamily: 'var(--font-body)',
                fontStyle: 'italic',
                fontWeight: 300,
                fontSize: '0.75rem',
                color: 'rgba(250, 246, 240, 0.48)',
                lineHeight: 1.6,
                marginBottom: '1rem',
              }}>
                The Gambia&apos;s first certified yoga instructor.
              </p>
              <div className="footer-brand-rule" style={{
                width: '40px',
                height: '1px',
                backgroundColor: 'rgba(200, 150, 62, 0.5)',
              }} />
            </motion.div>

            {/* Column 2 — Quick Links */}
            <motion.div
              className="footer-col-mid"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: 0.2, ease: 'easeOut' }}
            >
              <p style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.55rem',
                fontWeight: 500,
                letterSpacing: '0.26em',
                textTransform: 'uppercase',
                color: 'var(--color-gold)',
                marginBottom: '0.85rem',
              }}>
                Explore
              </p>
              <nav>
                {navLinks.map((link) => (
                  <a key={link.label} href={link.href} className="footer-nav-link">
                    {link.label}
                  </a>
                ))}
              </nav>
            </motion.div>

            {/* Column 3 — Connect */}
            <motion.div
              className="footer-col-right"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: 0.3, ease: 'easeOut' }}
            >
              <p style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.55rem',
                fontWeight: 500,
                letterSpacing: '0.26em',
                textTransform: 'uppercase',
                color: 'var(--color-gold)',
                marginBottom: '0.85rem',
              }}>
                Connect
              </p>
              <a
                href="https://wa.me/2205239052"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-wa-link"
              >
                +220 523 9052
              </a>
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                >
                  {link.label}
                </a>
              ))}
            </motion.div>
          </div>

          {/* ── Row 2: divider ── */}
          <div style={{
            height: '1px',
            backgroundColor: 'rgba(200, 150, 62, 0.15)',
            marginBottom: '2rem',
          }} />

          {/* ── Row 3: bottom bar ── */}
          <div className="footer-bottom">
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.7rem',
              fontWeight: 300,
              color: 'rgba(250, 246, 240, 0.38)',
              letterSpacing: '0.02em',
            }}>
              © 2025 Maya&apos;s Yoga Studio. All rights reserved.
            </p>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.7rem',
              fontWeight: 300,
              color: 'rgba(250, 246, 240, 0.38)',
              letterSpacing: '0.02em',
            }}>
              Designed with ✦ for The Gambia
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}
