'use client'

import { motion } from 'framer-motion'

const socialLinks = [
  { label: 'Instagram', handle: '@mayayogalb', href: 'https://instagram.com/mayayogalb' },
  { label: 'TikTok', handle: '@gambianyogagirl', href: 'https://tiktok.com/@gambianyogagirl' },
  { label: 'Facebook', handle: "Maya's Yoga Studio", href: 'https://facebook.com/mayasyogastudio' },
]

function WhatsAppIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16 2.667C8.636 2.667 2.667 8.636 2.667 16c0 2.333.624 4.52 1.716 6.41l-1.716 6.923 7.127-1.676A13.267 13.267 0 0016 29.333c7.364 0 13.333-5.969 13.333-13.333S23.364 2.667 16 2.667zm-3.76 7.463c-.213 0-.56.08-.853.4-.293.32-1.12 1.093-1.12 2.666 0 1.574 1.147 3.094 1.307 3.307.16.213 2.24 3.52 5.52 4.8 2.72 1.053 3.28.8 3.867.747.587-.053 1.867-.747 2.133-1.467.267-.72.267-1.333.187-1.467-.08-.133-.293-.213-.613-.373-.32-.16-1.867-.933-2.16-1.04-.293-.107-.507-.16-.72.16-.213.32-.827 1.04-.987 1.226-.16.187-.32.213-.64.053-.32-.16-1.333-.493-2.546-1.573-.947-.84-1.587-1.88-1.773-2.2-.187-.32-.027-.494.12-.653.133-.147.32-.374.467-.56.147-.187.187-.32.293-.533.107-.214.053-.4-.027-.56-.08-.16-.693-1.72-.96-2.347-.253-.6-.507-.52-.693-.52z"
        fill="rgba(250,246,240,0.92)"
      />
    </svg>
  )
}

function MapPinIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2Z"
        stroke="var(--color-gold)" strokeWidth="1.4" fill="rgba(200,150,62,0.12)"
      />
      <circle cx="12" cy="9" r="2.4" stroke="var(--color-gold)" strokeWidth="1.4" fill="none" />
    </svg>
  )
}

function SocialIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="3.5" stroke="var(--color-gold)" strokeWidth="1.4" />
      <path
        d="M19.5 12C19.5 16.142 16.142 19.5 12 19.5C7.858 19.5 4.5 16.142 4.5 12C4.5 7.858 7.858 4.5 12 4.5C16.142 4.5 19.5 7.858 19.5 12Z"
        stroke="var(--color-gold)" strokeWidth="1.4"
      />
      <path
        d="M19.5 12C19.5 14.2 18.4 15.5 17 15.5C15.6 15.5 15.5 14 15.5 12C15.5 10 15.6 8.5 17 8.5C18.4 8.5 19.5 9.8 19.5 12Z"
        stroke="var(--color-gold)" strokeWidth="1.4"
      />
    </svg>
  )
}

export default function Contact() {
  return (
    <>
      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
          align-items: start;
        }
        @media (min-width: 1024px) {
          .contact-grid {
            grid-template-columns: 1fr 1fr;
            gap: 2.5rem;
            align-items: stretch;
          }
        }
        .contact-social-link {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          text-decoration: none;
          color: rgba(250, 246, 240, 0.78);
          font-family: var(--font-body);
          font-size: 0.875rem;
          font-weight: 300;
          padding: 0.3rem 0;
          transition: color 0.25s ease;
          cursor: pointer;
        }
        .contact-social-link:hover {
          color: var(--color-terracotta);
        }
        .contact-whatsapp-btn {
          display: block;
          text-align: center;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .contact-whatsapp-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 40px rgba(22, 28, 44, 0.45) !important;
        }
        .contact-right-block {
          position: relative;
          border-radius: 1rem;
          overflow: hidden;
          min-height: 400px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: clamp(2rem, 5vw, 3.5rem) 2.5rem;
          text-align: center;
        }
        @media (min-width: 1024px) {
          .contact-right-block { height: 100%; min-height: unset; }
        }
      `}</style>

      <section
        id="contact"
        style={{
          backgroundColor: 'var(--color-navy)',
          padding: 'clamp(5rem, 10vh, 8rem) 0',
        }}
      >
        <div
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '0 clamp(1.5rem, 5vw, 4rem)',
          }}
        >
          {/* ── Header ── */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
            style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem, 6vh, 4rem)' }}
          >
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.6rem',
              fontWeight: 500,
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color: 'var(--color-gold)',
              marginBottom: '1.25rem',
            }}>
              Get in Touch
            </p>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontWeight: 400,
              fontSize: 'clamp(2.4rem, 4.5vw, 4rem)',
              lineHeight: 1.05,
              color: 'var(--color-cream)',
              marginBottom: '1.1rem',
            }}>
              Ready to Begin?
            </h2>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 300,
              fontSize: 'clamp(0.95rem, 1.3vw, 1.05rem)',
              color: 'rgba(250, 246, 240, 0.7)',
              maxWidth: '440px',
              margin: '0 auto',
              lineHeight: 1.75,
            }}>
              Book a class, ask a question, or just say hello.<br />
              Mai personally responds to every message.
            </p>
          </motion.div>

          {/* ── Two-column grid ── */}
          <div className="contact-grid">

            {/* ── Left: contact cards ── */}
            <motion.div
              initial={{ x: -40, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
            >
              {/* Card 1 — WhatsApp */}
              <div style={{
                backgroundColor: 'var(--color-terracotta)',
                borderRadius: '1rem',
                padding: '2rem',
              }}>
                <div style={{ marginBottom: '1.25rem' }}>
                  <WhatsAppIcon />
                </div>
                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontStyle: 'italic',
                  fontWeight: 400,
                  fontSize: 'clamp(1.3rem, 2vw, 1.5rem)',
                  color: 'var(--color-cream)',
                  lineHeight: 1.2,
                  marginBottom: '0.65rem',
                }}>
                  Book via WhatsApp
                </h3>
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontWeight: 300,
                  fontSize: '0.875rem',
                  lineHeight: 1.78,
                  color: 'rgba(250, 246, 240, 0.82)',
                  marginBottom: '1.5rem',
                }}>
                  The fastest way to reach Mai.<br />
                  Send a message and she&apos;ll confirm your class within minutes.
                </p>
                <a
                  href="https://wa.me/2205239052"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-whatsapp-btn navbar-pulse"
                  style={{
                    backgroundColor: 'var(--color-cream)',
                    color: 'var(--color-navy)',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.82rem',
                    fontWeight: 500,
                    letterSpacing: '0.04em',
                    padding: '0.88rem 2rem',
                    borderRadius: '9999px',
                    textDecoration: 'none',
                    cursor: 'pointer',
                    boxShadow: '0 4px 20px rgba(22, 28, 44, 0.22)',
                    marginBottom: '1.1rem',
                  }}
                >
                  Message Mai Now
                </a>
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.68rem',
                  color: 'rgba(250, 246, 240, 0.52)',
                  letterSpacing: '0.03em',
                  textAlign: 'center',
                }}>
                  +220 523 9052 · +220 377 1645
                </p>
              </div>

              {/* Card 2 — Location */}
              <div style={{
                backgroundColor: 'var(--color-navy-light)',
                border: '1px solid rgba(250, 246, 240, 0.08)',
                borderRadius: '1rem',
                padding: '1.5rem',
              }}>
                <div style={{ marginBottom: '0.85rem' }}>
                  <MapPinIcon />
                </div>
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.58rem',
                  fontWeight: 500,
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  color: 'var(--color-gold)',
                  marginBottom: '0.55rem',
                }}>
                  Find Us
                </p>
                <p style={{
                  fontFamily: 'var(--font-display)',
                  fontStyle: 'italic',
                  fontWeight: 400,
                  fontSize: 'clamp(1rem, 1.5vw, 1.2rem)',
                  color: 'var(--color-cream)',
                  lineHeight: 1.5,
                }}>
                  Dollar Mall, Senegambia Highway<br />
                  The Gambia, West Africa
                </p>
              </div>

              {/* Card 3 — Social */}
              <div style={{
                backgroundColor: 'var(--color-navy-light)',
                border: '1px solid rgba(250, 246, 240, 0.08)',
                borderRadius: '1rem',
                padding: '1.5rem',
              }}>
                <div style={{ marginBottom: '0.85rem' }}>
                  <SocialIcon />
                </div>
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.58rem',
                  fontWeight: 500,
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  color: 'var(--color-gold)',
                  marginBottom: '0.85rem',
                }}>
                  Follow the Journey
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.1rem' }}>
                  {socialLinks.map((link, i) => (
                    <motion.a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-social-link"
                      initial={{ opacity: 0, y: 6 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.35 + i * 0.1, ease: 'easeOut' }}
                    >
                      <span style={{ color: 'rgba(250,246,240,0.25)', fontSize: '0.6rem' }}>—</span>
                      <span>
                        <span style={{ fontWeight: 400 }}>{link.label}</span>
                        <span style={{ opacity: 0.45, marginLeft: '0.4rem', fontSize: '0.8rem' }}>{link.handle}</span>
                      </span>
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* ── Right: decorative map block ── */}
            <motion.div
              initial={{ x: 40, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                className="contact-right-block"
                style={{
                  background: 'linear-gradient(135deg, var(--color-terracotta) 0%, var(--color-navy) 70%)',
                }}
              >
                {/* Map pin — large */}
                <div style={{ marginBottom: '1.25rem' }}>
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2Z"
                      stroke="rgba(200,150,62,0.8)" strokeWidth="0.9" fill="rgba(200,150,62,0.14)"
                    />
                    <circle cx="12" cy="9" r="2.4" stroke="rgba(200,150,62,0.8)" strokeWidth="0.9" fill="none" />
                  </svg>
                </div>

                {/* Large watermark text */}
                <p style={{
                  fontFamily: 'var(--font-display)',
                  fontStyle: 'italic',
                  fontWeight: 400,
                  fontSize: 'clamp(2.8rem, 7vw, 5.5rem)',
                  color: 'rgba(250, 246, 240, 0.13)',
                  lineHeight: 1,
                  letterSpacing: '-0.02em',
                  marginBottom: '1.5rem',
                  userSelect: 'none',
                }}>
                  The Gambia
                </p>

                {/* Sub label */}
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.78rem',
                  fontWeight: 300,
                  color: 'rgba(250, 246, 240, 0.58)',
                  letterSpacing: '0.06em',
                  marginBottom: '1.4rem',
                }}>
                  Senegambia Strip, Atlantic Coast
                </p>

                {/* Gold rule */}
                <div style={{
                  width: '44px',
                  height: '1px',
                  backgroundColor: 'rgba(200, 150, 62, 0.42)',
                  marginBottom: '1.2rem',
                }} />

                {/* Coordinates */}
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.62rem',
                  fontWeight: 400,
                  color: 'rgba(250, 246, 240, 0.36)',
                  letterSpacing: '0.12em',
                }}>
                  13.4549° N, 16.5790° W
                </p>

                {/* Floating badge */}
                <div style={{
                  position: 'absolute',
                  bottom: '1.5rem',
                  right: '1.5rem',
                  backgroundColor: 'var(--color-cream)',
                  borderRadius: '0.875rem',
                  padding: '0.9rem 1.25rem',
                  boxShadow: '0 8px 32px rgba(22, 28, 44, 0.22), 0 2px 8px rgba(22, 28, 44, 0.1)',
                }}>
                  <p style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.5rem',
                    fontWeight: 500,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'var(--color-terracotta)',
                    marginBottom: '0.28rem',
                  }}>
                    ✦ Open to All
                  </p>
                  <p style={{
                    fontFamily: 'var(--font-display)',
                    fontStyle: 'italic',
                    fontWeight: 400,
                    fontSize: '0.95rem',
                    color: 'var(--color-navy)',
                    lineHeight: 1.35,
                  }}>
                    Locals · Tourists<br />
                    Expats · Hotel Guests
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
