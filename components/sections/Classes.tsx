'use client'

import { motion } from 'framer-motion'

function SunWaveIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="11" r="4.5" stroke="rgba(250,246,240,0.88)" strokeWidth="1.4" />
      <line x1="16" y1="3" x2="16" y2="5.5" stroke="rgba(250,246,240,0.88)" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="16" y1="16.5" x2="16" y2="19" stroke="rgba(250,246,240,0.88)" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="7.5" y1="11" x2="10" y2="11" stroke="rgba(250,246,240,0.88)" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="22" y1="11" x2="24.5" y2="11" stroke="rgba(250,246,240,0.88)" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="10.05" y1="4.05" x2="11.83" y2="5.83" stroke="rgba(250,246,240,0.88)" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="20.17" y1="16.17" x2="21.95" y2="17.95" stroke="rgba(250,246,240,0.88)" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="21.95" y1="4.05" x2="20.17" y2="5.83" stroke="rgba(250,246,240,0.88)" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="11.83" y1="16.17" x2="10.05" y2="17.95" stroke="rgba(250,246,240,0.88)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M3 26 Q7 22.5 11 26 Q15 29.5 19 26 Q23 22.5 27 26" stroke="rgba(250,246,240,0.88)" strokeWidth="1.4" strokeLinecap="round" fill="none" />
    </svg>
  )
}

function LotusIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M16 24 C16 24 10.5 18 10.5 12.5 C10.5 9.5 13 7 16 7 C19 7 21.5 9.5 21.5 12.5 C21.5 18 16 24 16 24Z"
        stroke="rgba(250,246,240,0.88)" strokeWidth="1.4" fill="none" strokeLinejoin="round"
      />
      <path
        d="M10.5 20 C10.5 20 4.5 17 4.5 11 C4.5 8.5 7 7 9.5 8 C11.5 8.8 12.5 11 10.5 20Z"
        stroke="rgba(250,246,240,0.88)" strokeWidth="1.4" fill="none" strokeLinejoin="round"
      />
      <path
        d="M21.5 20 C21.5 20 27.5 17 27.5 11 C27.5 8.5 25 7 22.5 8 C20.5 8.8 19.5 11 21.5 20Z"
        stroke="rgba(250,246,240,0.88)" strokeWidth="1.4" fill="none" strokeLinejoin="round"
      />
      <line x1="16" y1="24" x2="16" y2="29" stroke="rgba(250,246,240,0.88)" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

function CalendarLotusIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="6" width="26" height="23" rx="2.5" stroke="rgba(250,246,240,0.88)" strokeWidth="1.4" fill="none" />
      <line x1="3" y1="12" x2="29" y2="12" stroke="rgba(250,246,240,0.88)" strokeWidth="1.4" />
      <line x1="10" y1="3" x2="10" y2="9" stroke="rgba(250,246,240,0.88)" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="22" y1="3" x2="22" y2="9" stroke="rgba(250,246,240,0.88)" strokeWidth="1.4" strokeLinecap="round" />
      <path
        d="M16 26.5 C16 26.5 13.5 24 13.5 22 C13.5 20.5 14.8 19.5 16 20 C17.2 19.5 18.5 20.5 18.5 22 C18.5 24 16 26.5 16 26.5Z"
        stroke="rgba(250,246,240,0.88)" strokeWidth="1.2" fill="none" strokeLinejoin="round"
      />
      <path
        d="M13.5 23 C13.5 23 10 21.5 10 19 C10 17.5 11.5 17 12.5 18 C13.5 19 13 21 13.5 23Z"
        stroke="rgba(250,246,240,0.88)" strokeWidth="1.2" fill="none" strokeLinejoin="round"
      />
      <path
        d="M18.5 23 C18.5 23 22 21.5 22 19 C22 17.5 20.5 17 19.5 18 C18.5 19 19 21 18.5 23Z"
        stroke="rgba(250,246,240,0.88)" strokeWidth="1.2" fill="none" strokeLinejoin="round"
      />
    </svg>
  )
}

const classItems = [
  {
    Icon: SunWaveIcon,
    label: 'SIGNATURE EXPERIENCE',
    title: 'Beach & Outdoor Yoga',
    description:
      'Practice at sunrise or golden hour on the Senegambia strip. Sessions held at Aqua View and along the Atlantic coast. The perfect wellness experience for visitors to The Gambia.',
    tags: ['Tourist Friendly', 'All Levels', 'Outdoor'],
    delay: 0.15,
  },
  {
    Icon: LotusIcon,
    label: 'HOTEL SESSIONS',
    title: 'Resort Yoga & Wellness',
    description:
      'Private and group sessions at Senegambia Beach Hotel and African Princess. Ideal for hotel guests seeking a premium wellness add-on to their Gambia stay.',
    tags: ['Hotel Guests', 'Private Available', 'All Levels'],
    delay: 0.30,
  },
  {
    Icon: CalendarLotusIcon,
    label: 'ONGOING PRACTICE',
    title: 'Weekly Studio Classes',
    description:
      'Regular classes at Dollar Mall, Senegambia Highway. Open to all — locals, expats, and long-stay visitors. Build a consistent practice in a warm, welcoming space.',
    tags: ['Locals Welcome', 'Expats', 'Weekly Schedule'],
    delay: 0.45,
  },
]

export default function Classes() {
  return (
    <>
      <style>{`
        .classes-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }
        @media (min-width: 768px) {
          .classes-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 1024px) {
          .classes-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        .class-card {
          background-color: var(--color-navy-light);
          border: 1px solid rgba(250, 246, 240, 0.08);
          border-radius: 1rem;
          padding: 2rem;
          cursor: pointer;
          transition: border-color 0.25s ease, box-shadow 0.25s ease;
          display: flex;
          flex-direction: column;
        }
        .class-card:hover {
          border-color: rgba(200, 150, 62, 0.4);
          box-shadow: 0 8px 40px rgba(200, 150, 62, 0.12), 0 2px 16px rgba(0, 0, 0, 0.3);
        }
        .class-cta {
          position: relative;
          display: inline-block;
          font-family: var(--font-body);
          font-size: 0.8rem;
          font-weight: 500;
          color: var(--color-terracotta);
          text-decoration: none;
          letter-spacing: 0.03em;
          cursor: pointer;
          padding-bottom: 2px;
        }
        .class-cta::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 0;
          right: 0;
          height: 1px;
          background-color: var(--color-terracotta);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.3s ease;
        }
        .class-cta:hover::after {
          transform: scaleX(1);
        }
      `}</style>

      <section
        id="classes"
        style={{
          backgroundColor: 'var(--color-navy)',
          paddingTop: 'clamp(5rem, 10vh, 8rem)',
          overflow: 'hidden',
        }}
      >
        {/* ── Header ── */}
        <div
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '0 clamp(1.5rem, 5vw, 4rem)',
          }}
        >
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
              What We Offer
            </p>

            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontWeight: 400,
              fontSize: 'clamp(2.1rem, 4vw, 3.5rem)',
              lineHeight: 1.1,
              color: 'var(--color-cream)',
              marginBottom: '1.25rem',
            }}>
              Yoga for Every Body.<br />Every Level. Every Goal.
            </h2>

            <p style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 300,
              fontSize: 'clamp(0.88rem, 1.2vw, 1rem)',
              color: 'rgba(250, 246, 240, 0.6)',
              maxWidth: '440px',
              margin: '0 auto',
              lineHeight: 1.75,
            }}>
              Whether you&apos;re here for a week or a lifetime — there&apos;s a class for you.
            </p>
          </motion.div>

          {/* ── Cards ── */}
          <div className="classes-grid" style={{ marginBottom: 'clamp(3rem, 6vh, 4.5rem)' }}>
            {classItems.map((item, i) => (
              <motion.div
                key={i}
                className="class-card"
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.65, delay: item.delay, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6, transition: { type: 'spring', stiffness: 300, damping: 22 } }}
              >
                {/* Icon */}
                <div style={{ marginBottom: '1.5rem' }}>
                  <item.Icon />
                </div>

                {/* Label */}
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.55rem',
                  fontWeight: 500,
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  color: 'var(--color-gold)',
                  marginBottom: '0.55rem',
                }}>
                  {item.label}
                </p>

                {/* Title */}
                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontStyle: 'italic',
                  fontWeight: 400,
                  fontSize: 'clamp(1.35rem, 2vw, 1.6rem)',
                  color: 'var(--color-cream)',
                  lineHeight: 1.2,
                  marginBottom: '1rem',
                }}>
                  {item.title}
                </h3>

                {/* Description */}
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontWeight: 300,
                  fontSize: '0.85rem',
                  lineHeight: 1.8,
                  color: 'rgba(250, 246, 240, 0.7)',
                  marginBottom: '1.5rem',
                  flex: '1 1 auto',
                }}>
                  {item.description}
                </p>

                {/* Tags */}
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                  marginBottom: '1.75rem',
                }}>
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '0.65rem',
                        fontWeight: 400,
                        color: 'var(--color-terracotta)',
                        backgroundColor: 'rgba(124, 54, 38, 0.2)',
                        borderRadius: '9999px',
                        padding: '0.28rem 0.7rem',
                        letterSpacing: '0.01em',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <a
                  href="https://wa.me/2205239052"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="class-cta"
                >
                  Book This Class →
                </a>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── Locations strip ── */}
        <motion.div
          initial={{ x: -30, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          style={{
            backgroundColor: 'var(--color-terracotta)',
            padding: 'clamp(1.25rem, 3vh, 1.75rem) clamp(1.5rem, 5vw, 4rem)',
            textAlign: 'center',
          }}
        >
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.55rem',
            fontWeight: 500,
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color: 'var(--color-gold)',
            marginBottom: '0.5rem',
          }}>
            Where We Teach
          </p>
          <p style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontWeight: 400,
            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
            color: 'var(--color-cream)',
            lineHeight: 1.6,
          }}>
            Aqua View · Senegambia Beach Hotel · African Princess · Dollar Mall Studio
          </p>
        </motion.div>
      </section>
    </>
  )
}
