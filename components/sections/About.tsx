'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

const paragraphs = [
  "At just seven years old, Mai Kujabi was diagnosed with Rheumatoid Arthritis. The condition that affects millions worldwide — stiff joints, chronic pain, a body that feels like a stranger — became her daily reality growing up in The Gambia.",
  "Then she found yoga. Not as a trend, not as exercise — but as medicine. Over years of dedicated practice, Mai didn't just manage her condition. She healed. And in doing so, she discovered her purpose: to bring that same transformation to others.",
  "Today, Mai Kujabi is The Gambia's first certified yoga instructor. She leads classes at Aqua View, Senegambia Beach Hotel, and African Princess — and she teaches not just postures, but mindfulness, resilience, and the quiet power of knowing your own body.",
]

const stats = [
  {
    label: "The Gambia's",
    value: 'First Certified',
    descriptor: 'Yoga instructor in the country',
    delay: 0.35,
  },
  {
    label: 'All Levels',
    value: 'Welcome',
    descriptor: 'Beginner to Advanced',
    delay: 0.45,
  },
]

function Stat({
  label,
  value,
  descriptor,
  delay,
}: {
  label: string
  value: string
  descriptor: string
  delay: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.55, delay, ease: 'easeOut' }}
      style={{ flex: '1 1 0%', minWidth: '120px' }}
    >
      <p style={{
        fontFamily: 'var(--font-body)',
        fontSize: '0.58rem',
        fontWeight: 500,
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        color: 'var(--color-terracotta)',
        marginBottom: '0.3rem',
      }}>
        {label}
      </p>
      <p style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(1.25rem, 2vw, 1.55rem)',
        fontStyle: 'italic',
        fontWeight: 400,
        color: 'var(--color-navy)',
        lineHeight: 1.15,
        marginBottom: '0.3rem',
      }}>
        {value}
      </p>
      <p style={{
        fontFamily: 'var(--font-body)',
        fontSize: '0.72rem',
        color: 'rgba(22, 28, 44, 0.5)',
        lineHeight: 1.5,
        fontWeight: 300,
      }}>
        {descriptor}
      </p>
    </motion.div>
  )
}

export default function About() {
  return (
    <>
      <style>{`
        @keyframes about-badge-float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-7px); }
        }
        .about-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
          align-items: center;
        }
        .about-text  { order: 2; }
        .about-visual { order: 1; }
        @media (min-width: 1024px) {
          .about-grid {
            grid-template-columns: 55fr 45fr;
            gap: 5rem;
          }
          .about-text  { order: 1; }
          .about-visual { order: 2; }
        }
        .about-image-wrap {
          aspect-ratio: 4 / 3;
        }
        @media (min-width: 1024px) {
          .about-image-wrap {
            aspect-ratio: 3 / 4;
          }
        }
        .about-cta-link {
          position: relative;
          display: inline-block;
        }
        .about-cta-link::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          right: 0;
          height: 1px;
          background-color: var(--color-terracotta);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.3s ease;
        }
        .about-cta-link:hover::after {
          transform: scaleX(1);
        }
      `}</style>

      <section
        id="about"
        style={{
          backgroundColor: 'var(--color-sand)',
          padding: 'clamp(5rem, 10vh, 8rem) 0',
          overflow: 'hidden',
        }}
      >
        <div
          className="about-grid"
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '0 clamp(1.5rem, 5vw, 4rem)',
          }}
        >
          {/* ── Left: editorial copy ── */}
          <motion.div
            className="about-text"
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Section label */}
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.6rem',
              fontWeight: 500,
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color: 'var(--color-terracotta)',
              marginBottom: '1.75rem',
            }}>
              Her Story
            </p>

            {/* Pull quote */}
            <motion.blockquote
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              style={{
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                fontWeight: 400,
                fontSize: 'clamp(1.45rem, 2.4vw, 1.875rem)',
                lineHeight: 1.35,
                color: 'var(--color-navy)',
                paddingLeft: '1.5rem',
                borderLeft: '2px solid var(--color-terracotta)',
                marginBottom: '2.5rem',
                margin: '0 0 2.5rem 0',
              }}
            >
              &ldquo;I was told my body was fighting itself. Yoga taught me it was fighting{' '}
              <em>for</em> me.&rdquo;
            </motion.blockquote>

            {/* Body copy */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2.75rem' }}>
              {paragraphs.map((para, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.6, delay: 0.18 + i * 0.1, ease: 'easeOut' }}
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 'clamp(0.88rem, 1.15vw, 1rem)',
                    lineHeight: 1.9,
                    color: 'rgba(22, 28, 44, 0.8)',
                    fontWeight: 300,
                  }}
                >
                  {para}
                </motion.p>
              ))}
            </div>

            {/* Gold divider */}
            <div style={{
              width: '60px',
              height: '1px',
              backgroundColor: 'rgba(200, 150, 62, 0.38)',
              marginBottom: '2.25rem',
            }} />

            {/* Stats */}
            <div style={{
              display: 'flex',
              gap: '2.5rem',
              flexWrap: 'wrap',
              marginBottom: '2.75rem',
            }}>
              {stats.map((s) => (
                <Stat key={s.label} {...s} />
              ))}
            </div>

            {/* CTA link */}
            <motion.a
              href="#classes"
              className="about-cta-link"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.85rem',
                fontWeight: 500,
                color: 'var(--color-terracotta)',
                textDecoration: 'none',
                letterSpacing: '0.04em',
                cursor: 'pointer',
              }}
            >
              Begin your own transformation →
            </motion.a>
          </motion.div>

          {/* ── Right: visual ── */}
          <motion.div
            className="about-visual"
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: 'relative' }}
          >
            {/* Decorative sun-wheel circles behind image */}
            <div aria-hidden="true" style={{
              position: 'absolute',
              top: '-44px',
              right: '-44px',
              width: '280px',
              height: '280px',
              borderRadius: '50%',
              border: '1px solid rgba(200, 150, 62, 0.24)',
              zIndex: 0,
              pointerEvents: 'none',
            }} />
            <div aria-hidden="true" style={{
              position: 'absolute',
              top: '-22px',
              right: '-22px',
              width: '236px',
              height: '236px',
              borderRadius: '50%',
              border: '1px solid rgba(200, 150, 62, 0.1)',
              zIndex: 0,
              pointerEvents: 'none',
            }} />

            {/* Image box */}
            <div
              className="about-image-wrap"
              style={{
                position: 'relative',
                zIndex: 1,
                borderRadius: '1rem',
                overflow: 'hidden',
              }}
            >
              <Image
                src="/gallery/mai-04.jpg"
                alt="Mai Kujabi leading a yoga session in The Gambia"
                fill
                style={{ objectFit: 'cover', objectPosition: 'center top' }}
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
              {/* Depth gradient overlay */}
              <div aria-hidden="true" style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(22,28,44,0.4) 0%, transparent 55%)',
                pointerEvents: 'none',
              }} />
            </div>

            {/* Floating credential badge */}
            <div style={{
              position: 'absolute',
              bottom: '2rem',
              left: '-1.25rem',
              zIndex: 2,
              backgroundColor: 'var(--color-cream)',
              borderRadius: '0.875rem',
              padding: '1rem 1.4rem',
              boxShadow: '0 8px 32px rgba(22, 28, 44, 0.16), 0 2px 8px rgba(22, 28, 44, 0.08)',
              animation: 'about-badge-float 4.2s ease-in-out infinite',
              backdropFilter: 'blur(8px)',
            }}>
              <p style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.52rem',
                fontWeight: 500,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--color-terracotta)',
                marginBottom: '0.25rem',
              }}>
                ✦ The Gambia&apos;s First
              </p>
              <p style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1rem, 1.5vw, 1.15rem)',
                fontStyle: 'italic',
                fontWeight: 500,
                color: 'var(--color-navy)',
                lineHeight: 1.2,
              }}>
                Certified Yoga<br />Instructor
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
