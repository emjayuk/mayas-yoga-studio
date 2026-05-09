'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'

const galleryImages = [
  '/gallery/mai-01.jpg',
  '/gallery/mai-02.jpg',
  '/gallery/mai-03.jpg',
  '/gallery/mai-04.jpg',
  '/gallery/mai-05.jpg',
  '/gallery/mai-06.jpg',
  '/gallery/mai-07.jpg',
  '/gallery/mai-08.jpg',
  '/gallery/mai-09.jpg',
  '/gallery/mai-10.jpg',
  '/gallery/mai-11.jpg',
  '/gallery/mai-12.jpg',
]

function LotusOverlayIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M16 24 C16 24 10.5 18 10.5 12.5 C10.5 9.5 13 7 16 7 C19 7 21.5 9.5 21.5 12.5 C21.5 18 16 24 16 24Z"
        stroke="rgba(250,246,240,0.95)" strokeWidth="1.4" fill="none" strokeLinejoin="round"
      />
      <path
        d="M10.5 20 C10.5 20 4.5 17 4.5 11 C4.5 8.5 7 7 9.5 8 C11.5 8.8 12.5 11 10.5 20Z"
        stroke="rgba(250,246,240,0.95)" strokeWidth="1.4" fill="none" strokeLinejoin="round"
      />
      <path
        d="M21.5 20 C21.5 20 27.5 17 27.5 11 C27.5 8.5 25 7 22.5 8 C20.5 8.8 19.5 11 21.5 20Z"
        stroke="rgba(250,246,240,0.95)" strokeWidth="1.4" fill="none" strokeLinejoin="round"
      />
      <line x1="16" y1="24" x2="16" y2="29" stroke="rgba(250,246,240,0.95)" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

export default function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)

  const openLightbox = (index: number) => {
    setCurrentIndex(index)
    setLightboxOpen(true)
  }

  const closeLightbox = () => setLightboxOpen(false)

  useEffect(() => {
    if (!lightboxOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false)
      if (e.key === 'ArrowRight') setCurrentIndex(i => (i + 1) % galleryImages.length)
      if (e.key === 'ArrowLeft') setCurrentIndex(i => (i - 1 + galleryImages.length) % galleryImages.length)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightboxOpen])

  useEffect(() => {
    document.body.style.overflow = lightboxOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [lightboxOpen])

  return (
    <>
      <style>{`
        .gallery-masonry {
          columns: 3;
          column-gap: 1rem;
        }
        @media (max-width: 1023px) {
          .gallery-masonry { columns: 2; }
        }
        @media (max-width: 639px) {
          .gallery-masonry { columns: 1; }
        }
        .gallery-item {
          break-inside: avoid;
          margin-bottom: 1rem;
          position: relative;
          overflow: hidden;
          border-radius: 0.75rem;
          cursor: pointer;
          display: block;
        }
        .gallery-item img {
          display: block;
          width: 100%;
          height: auto;
          transition: transform 0.45s ease, filter 0.45s ease;
        }
        .gallery-item:hover img {
          transform: scale(1.03);
          filter: brightness(1.07);
        }
        .gallery-overlay {
          position: absolute;
          inset: 0;
          background: rgba(124, 54, 38, 0.22);
          opacity: 0;
          transition: opacity 0.35s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 0.75rem;
          pointer-events: none;
        }
        .gallery-item:hover .gallery-overlay {
          opacity: 1;
        }
        .gallery-overlay-lotus {
          transform: scale(0);
          transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .gallery-item:hover .gallery-overlay-lotus {
          transform: scale(1);
        }
        .lightbox-arrow {
          background: rgba(250, 246, 240, 0.1);
          border: 1px solid rgba(250, 246, 240, 0.18);
          border-radius: 50%;
          width: 52px;
          height: 52px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.25s ease, border-color 0.25s ease;
          flex-shrink: 0;
        }
        .lightbox-arrow:hover {
          background: rgba(250, 246, 240, 0.2);
          border-color: rgba(250, 246, 240, 0.38);
        }
        .gallery-cta-btn {
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .gallery-cta-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 40px rgba(124, 54, 38, 0.5) !important;
        }
      `}</style>

      <section
        id="gallery"
        style={{
          backgroundColor: 'var(--color-sand)',
          paddingTop: 'clamp(5rem, 10vh, 8rem)',
          paddingBottom: 'clamp(3.5rem, 7vh, 5.5rem)',
          overflow: 'hidden',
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
            style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem, 5vh, 4rem)' }}
          >
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.6rem',
              fontWeight: 500,
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color: 'var(--color-terracotta)',
              marginBottom: '1.25rem',
            }}>
              Life in Motion
            </p>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontWeight: 400,
              fontSize: 'clamp(2.1rem, 4vw, 3.2rem)',
              lineHeight: 1.1,
              color: 'var(--color-navy)',
              marginBottom: '1.1rem',
            }}>
              Every Pose Tells a Story.
            </h2>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 300,
              fontSize: 'clamp(0.88rem, 1.2vw, 1rem)',
              color: 'rgba(22, 28, 44, 0.6)',
              maxWidth: '440px',
              margin: '0 auto',
              lineHeight: 1.75,
            }}>
              From Gambian beaches to resort terraces — yoga as it was meant to be.
            </p>
          </motion.div>

          {/* ── Masonry grid ── */}
          <div className="gallery-masonry" style={{ marginBottom: 'clamp(3.5rem, 7vh, 5rem)' }}>
            {galleryImages.map((src, i) => (
              <motion.div
                key={i}
                className="gallery-item"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: 'easeOut' }}
                onClick={() => openLightbox(i)}
                role="button"
                tabIndex={0}
                aria-label={`View yoga session photo ${i + 1}`}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') openLightbox(i) }}
              >
                <Image
                  src={src}
                  alt={`Mai Kujabi yoga session, The Gambia — photo ${i + 1}`}
                  width={800}
                  height={600}
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
                <div className="gallery-overlay">
                  <div className="gallery-overlay-lotus">
                    <LotusOverlayIcon />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* ── Bottom CTA ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: 0.15, ease: 'easeOut' }}
            style={{ textAlign: 'center' }}
          >
            <p style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 300,
              fontSize: '0.875rem',
              color: 'rgba(22, 28, 44, 0.6)',
              marginBottom: '0.65rem',
              letterSpacing: '0.02em',
            }}>
              Want to experience this for yourself?
            </p>
            <p style={{
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontWeight: 400,
              fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
              color: 'var(--color-navy)',
              lineHeight: 1.2,
              marginBottom: '2rem',
            }}>
              Your transformation starts with one class.
            </p>
            <a
              href="https://wa.me/2205239052"
              target="_blank"
              rel="noopener noreferrer"
              className="gallery-cta-btn"
              style={{
                display: 'inline-block',
                backgroundColor: 'var(--color-terracotta)',
                color: 'var(--color-cream)',
                fontFamily: 'var(--font-body)',
                fontSize: '0.8rem',
                fontWeight: 500,
                letterSpacing: '0.06em',
                padding: '0.9rem 2.2rem',
                borderRadius: '9999px',
                textDecoration: 'none',
                cursor: 'pointer',
                boxShadow: '0 4px 24px rgba(124, 54, 38, 0.28)',
              }}
            >
              Book via WhatsApp
            </a>
          </motion.div>
        </div>
      </section>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeLightbox}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(22, 28, 44, 0.95)',
              backdropFilter: 'blur(14px)',
              zIndex: 100,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '2rem',
            }}
          >
            {/* Close button */}
            <button
              onClick={closeLightbox}
              aria-label="Close lightbox"
              style={{
                position: 'absolute',
                top: '1.5rem',
                right: '1.5rem',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                padding: '0.5rem',
                lineHeight: 1,
                zIndex: 101,
              }}
            >
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <line x1="5" y1="5" x2="23" y2="23" stroke="rgba(250,246,240,0.8)" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="23" y1="5" x2="5" y2="23" stroke="rgba(250,246,240,0.8)" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>

            {/* Prev arrow */}
            <button
              className="lightbox-arrow"
              onClick={(e) => { e.stopPropagation(); setCurrentIndex(i => (i - 1 + galleryImages.length) % galleryImages.length) }}
              aria-label="Previous image"
              style={{
                position: 'absolute',
                left: 'clamp(0.75rem, 3vw, 2rem)',
                top: '50%',
                transform: 'translateY(-50%)',
                zIndex: 101,
              }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M13 4L7 10L13 16" stroke="rgba(250,246,240,0.85)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            {/* Image */}
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.88 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={galleryImages[currentIndex]}
                alt={`Mai Kujabi yoga session, The Gambia — photo ${currentIndex + 1}`}
                width={1200}
                height={900}
                style={{
                  maxWidth: '86vw',
                  maxHeight: '82vh',
                  width: 'auto',
                  height: 'auto',
                  borderRadius: '0.875rem',
                  boxShadow: '0 32px 80px rgba(0, 0, 0, 0.65)',
                  display: 'block',
                }}
              />
            </motion.div>

            {/* Next arrow */}
            <button
              className="lightbox-arrow"
              onClick={(e) => { e.stopPropagation(); setCurrentIndex(i => (i + 1) % galleryImages.length) }}
              aria-label="Next image"
              style={{
                position: 'absolute',
                right: 'clamp(0.75rem, 3vw, 2rem)',
                top: '50%',
                transform: 'translateY(-50%)',
                zIndex: 101,
              }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M7 4L13 10L7 16" stroke="rgba(250,246,240,0.85)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            {/* Counter */}
            <p style={{
              position: 'absolute',
              bottom: '1.5rem',
              left: '50%',
              transform: 'translateX(-50%)',
              fontFamily: 'var(--font-body)',
              fontSize: '0.72rem',
              fontWeight: 400,
              color: 'rgba(250, 246, 240, 0.5)',
              letterSpacing: '0.12em',
              whiteSpace: 'nowrap',
              zIndex: 101,
            }}>
              {currentIndex + 1} / {galleryImages.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
