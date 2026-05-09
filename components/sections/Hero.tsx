'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'

const headlineLines = [
  'She Healed Herself.',
  "Now She'll",
  'Help Heal You.',
]

export default function Hero() {
  // Normalised 0–1 mouse position; 0.5/0.5 = centre (no offset)
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.5 })
  const sectionRef = useRef<HTMLElement>(null)

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (window.innerWidth <= 768) return   // skip parallax on mobile
    setMouse({
      x: e.clientX / window.innerWidth,
      y: e.clientY / window.innerHeight,
    })
  }, [])

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    el.addEventListener('mousemove', handleMouseMove as EventListener)
    return () => el.removeEventListener('mousemove', handleMouseMove as EventListener)
  }, [handleMouseMove])

  // Derived offsets
  const orbX = (mouse.x - 0.5)   // –0.5 … +0.5
  const orbY = (mouse.y - 0.5)
  const imgX = orbX * -15         // image moves opposite to mouse
  const imgY = orbY * -10

  return (
    <>
      <style>{`
        @keyframes hero-float-1 {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-22px); }
        }
        @keyframes hero-float-2 {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-16px); }
        }
        @keyframes hero-float-3 {
          0%, 100% { transform: translateY(0px); }
          40%       { transform: translateY(-28px); }
          80%       { transform: translateY(-10px); }
        }
        @keyframes hero-spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes hero-bounce {
          0%, 100% { transform: translateY(0px);  opacity: 0.6; }
          50%       { transform: translateY(8px);  opacity: 1;   }
        }

        .hero-content-grid {
          display: flex;
          align-items: center;
          gap: 4rem;
        }
        @media (max-width: 1023px) {
          .hero-content-grid {
            flex-direction: column;
            align-items: flex-start;
          }
        }

        .hero-cta-primary {
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .hero-cta-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 16px 48px rgba(124, 54, 38, 0.6) !important;
        }
        .hero-cta-secondary {
          transition: border-color 0.25s ease, background-color 0.25s ease;
        }
        .hero-cta-secondary:hover {
          border-color: rgba(250, 246, 240, 0.65) !important;
          background-color: rgba(250, 246, 240, 0.06) !important;
        }
      `}</style>

      <section
        ref={sectionRef}
        style={{
          minHeight: '100vh',
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: 'var(--color-navy)',   // fallback while image loads
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {/* ── Layer 0: hero image with Ken Burns + mouse parallax ── */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '-25px',           // oversized so Ken Burns + parallax never reveal bg
            zIndex: 0,
            pointerEvents: 'none',
            transform: `translate(${imgX}px, ${imgY}px)`,
            transition: 'transform 0.1s ease-out',
            willChange: 'transform',
          }}
        >
          <Image
            src="/hero-bg.jpg"
            alt=""
            fill
            priority
            style={{
              objectFit: 'cover',
              objectPosition: 'center',
              animation: 'kenBurns 20s ease-in-out infinite',
              willChange: 'transform',
            }}
          />
        </div>

        {/* ── Layer 1: gradient overlays for text legibility ── */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background: `
              linear-gradient(to right,  rgba(22,28,44,0.78) 0%, rgba(22,28,44,0.45) 50%, transparent 100%),
              linear-gradient(to top,    rgba(22,28,44,0.62) 0%, transparent 55%)
            `,
            zIndex: 1,
            pointerEvents: 'none',
          }}
        />

        {/* ── Layer 2: grain texture — breathing ── */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            animation: 'grainBreathe 4s ease-in-out infinite',
            zIndex: 2,
            pointerEvents: 'none',
          }}
        />

        {/* ── Layer 3: golden light shimmer sweep ── */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '-10%',
            right: '15%',
            width: '40%',
            height: '120%',
            background: 'linear-gradient(105deg, transparent 40%, rgba(200,150,62,0.06) 50%, transparent 60%)',
            animation: 'shimmer 8s ease-in-out infinite',
            animationDelay: '3s',
            zIndex: 3,
            pointerEvents: 'none',
          }}
        />

        {/* ── Layer 4: atmospheric orbs ── */}

        {/* Orb 1 — terracotta, bottom-left (stays stronger at 0.25) */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            bottom: '-8%',
            left: '-6%',
            transform: `translate(${orbX * 16.5}px, ${orbY * 11.4}px)`,
            transition: 'transform 1s cubic-bezier(0.25,0.1,0.25,1)',
            zIndex: 4,
            pointerEvents: 'none',
          }}
        >
          <div style={{
            width: '560px',
            height: '560px',
            borderRadius: '50%',
            backgroundColor: 'rgba(124,54,38,0.25)',
            filter: 'blur(88px)',
            animation: 'hero-float-1 7.5s ease-in-out infinite',
          }} />
        </div>

        {/* Orb 2 — gold, top-right (reduced to 0.15) */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '2%',
            right: '3%',
            transform: `translate(${-orbX * 11.4}px, ${orbY * 8.4}px)`,
            transition: 'transform 1.2s cubic-bezier(0.25,0.1,0.25,1)',
            zIndex: 4,
            pointerEvents: 'none',
          }}
        >
          <div style={{
            width: '360px',
            height: '360px',
            borderRadius: '50%',
            backgroundColor: 'rgba(200,150,62,0.15)',
            filter: 'blur(70px)',
            animation: 'hero-float-2 9.5s ease-in-out infinite',
          }} />
        </div>

        {/* Orb 3 — sage, center-right (reduced to 0.15) */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '38%',
            right: '22%',
            transform: `translate(${-orbX * 8.4}px, ${-orbY * 13.2}px)`,
            transition: 'transform 1.4s cubic-bezier(0.25,0.1,0.25,1)',
            zIndex: 4,
            pointerEvents: 'none',
          }}
        >
          <div style={{
            width: '280px',
            height: '280px',
            borderRadius: '50%',
            backgroundColor: 'rgba(143,168,136,0.15)',
            filter: 'blur(65px)',
            animation: 'hero-float-3 6.2s ease-in-out infinite',
          }} />
        </div>

        {/* ── Layer 10: content grid ── */}
        <div
          className="hero-content-grid"
          style={{
            position: 'relative',
            zIndex: 10,
            width: '100%',
            maxWidth: '1280px',
            margin: '0 auto',
            padding: 'clamp(6rem,10vh,9rem) clamp(1.5rem,5vw,4rem) clamp(4rem,8vh,7rem)',
          }}
        >
          {/* Left: copy */}
          <div style={{ flex: '1 1 auto', minWidth: 0, maxWidth: '640px' }}>

            {/* Eyebrow */}
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.2, ease: 'easeOut' }}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.62rem',
                fontWeight: 500,
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: 'var(--color-gold)',
                marginBottom: '1.5rem',
              }}
            >
              The Gambia&apos;s First Certified Yoga Instructor
            </motion.p>

            {/* Headline — 3 lines staggered */}
            <h1 style={{
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontWeight: 400,
              lineHeight: 1.06,
              color: 'var(--color-cream)',
              marginBottom: '2rem',
              fontSize: 'clamp(2.6rem, 5.5vw, 5.2rem)',
              textShadow: '0 2px 40px rgba(22,28,44,0.8)',
            }}>
              {headlineLines.map((line, i) => (
                <motion.span
                  key={i}
                  initial={{ y: 32, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.4 + i * 0.14,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ display: 'block' }}
                >
                  {line}
                </motion.span>
              ))}
            </h1>

            {/* Sub-headline */}
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 1.0, ease: 'easeOut' }}
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 300,
                fontSize: 'clamp(0.9rem, 1.4vw, 1.05rem)',
                lineHeight: 1.85,
                color: 'rgba(250,246,240,0.7)',
                maxWidth: '500px',
                marginBottom: '2.75rem',
                textShadow: '0 1px 20px rgba(22,28,44,0.6)',
              }}
            >
              Mai Kujabi was diagnosed with Rheumatoid Arthritis at a young age.
              Yoga didn&apos;t just change her life — it gave it back to her.
              Today she guides others through the same transformation in The Gambia.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 1.3, ease: 'easeOut' }}
              style={{
                display: 'flex',
                gap: '1rem',
                flexWrap: 'wrap',
                alignItems: 'center',
              }}
            >
              <a
                href="https://wa.me/2205239052"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-cta-primary"
                style={{
                  backgroundColor: 'var(--color-terracotta)',
                  color: 'var(--color-cream)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.8rem',
                  fontWeight: 500,
                  letterSpacing: '0.06em',
                  padding: '0.9rem 2.1rem',
                  borderRadius: '9999px',
                  textDecoration: 'none',
                  display: 'inline-block',
                  cursor: 'pointer',
                  boxShadow: '0 4px 24px rgba(124,54,38,0.35)',
                }}
              >
                Book a Class on WhatsApp
              </a>

              <a
                href="#about"
                className="hero-cta-secondary"
                style={{
                  backgroundColor: 'transparent',
                  color: 'var(--color-cream)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.8rem',
                  fontWeight: 400,
                  letterSpacing: '0.06em',
                  padding: '0.9rem 2.1rem',
                  borderRadius: '9999px',
                  border: '1px solid rgba(250,246,240,0.3)',
                  textDecoration: 'none',
                  display: 'inline-block',
                  cursor: 'pointer',
                }}
              >
                Meet Mai →
              </a>
            </motion.div>
          </div>

        </div>

        {/* ── Scroll indicator ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.8 }}
          style={{
            position: 'absolute',
            bottom: '2.5rem',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.4rem',
            zIndex: 10,
          }}
        >
          <div style={{
            width: '1px',
            height: '36px',
            background: 'linear-gradient(to bottom, transparent, rgba(200,150,62,0.4))',
            marginBottom: '0.3rem',
          }} />
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.56rem',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: 'rgba(200,150,62,0.55)',
          }}>
            Scroll to explore
          </p>
          <svg
            width="14"
            height="9"
            viewBox="0 0 14 9"
            fill="none"
            style={{ animation: 'hero-bounce 1.6s ease-in-out infinite' }}
          >
            <path
              d="M1 1L7 7L13 1"
              stroke="rgba(200,150,62,0.7)"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>

        {/* Bottom separator */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            bottom: 0,
            left: '6%',
            right: '6%',
            height: '1px',
            background: 'linear-gradient(to right, transparent, rgba(200,150,62,0.22), transparent)',
            zIndex: 10,
          }}
        />
      </section>
    </>
  )
}
