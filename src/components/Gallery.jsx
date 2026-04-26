import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState } from 'react'
import { X } from 'lucide-react'

// Aesthetic gradient placeholders simulating makeup looks
const items = [
  { id: 1, label: 'Bridal Gold', gradient: 'linear-gradient(135deg, #2a1f18 0%, #3d2b1f 40%, #1a1410 100%)', accent: '#c9a96e', span: 'tall' },
  { id: 2, label: 'Smoky Drama', gradient: 'linear-gradient(135deg, #111 0%, #1a1a2e 50%, #0a0a0a 100%)', accent: '#8888cc', span: 'normal' },
  { id: 3, label: 'Rose Bridal', gradient: 'linear-gradient(135deg, #2a1520 0%, #3d1f2b 50%, #1a1015 100%)', accent: '#d4a0a0', span: 'normal' },
  { id: 4, label: 'Editorial', gradient: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #111 100%)', accent: '#e8d5b0', span: 'wide' },
  { id: 5, label: 'Dewy Glam', gradient: 'linear-gradient(135deg, #1a1a10 0%, #2a2a18 50%, #111 100%)', accent: '#c9a96e', span: 'normal' },
  { id: 6, label: 'Mehndi Look', gradient: 'linear-gradient(135deg, #1a1510 0%, #2d2010 50%, #1a1510 100%)', accent: '#d4a060', span: 'normal' },
  { id: 7, label: 'Night Glam', gradient: 'linear-gradient(135deg, #0a0a15 0%, #15152a 50%, #0a0a0a 100%)', accent: '#a0a0d4', span: 'tall' },
  { id: 8, label: 'Soft Glam', gradient: 'linear-gradient(135deg, #1a1015 0%, #2a1a20 50%, #1a1015 100%)', accent: '#f0d0d0', span: 'normal' },
]

function GalleryCard({ item, onClick, index, inView }) {
  const [hovered, setHovered] = useState(false)
  const isTall = item.span === 'tall'
  const isWide = item.span === 'wide'

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      onClick={() => onClick(item)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        gridRow: isTall ? 'span 2' : 'span 1',
        gridColumn: isWide ? 'span 2' : 'span 1',
        background: item.gradient,
        cursor: 'pointer', overflow: 'hidden', position: 'relative',
        minHeight: isTall ? '400px' : '200px',
      }}
    >
      {/* Shimmer overlay */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{
          position: 'absolute', inset: 0,
          background: `radial-gradient(circle at 50% 50%, ${item.accent}22 0%, transparent 70%)`,
        }}
      />

      {/* Center icon */}
      <div style={{
        position: 'absolute', inset: 0, display: 'flex',
        alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '0.8rem',
      }}>
        <div style={{
          width: '50px', height: '50px', borderRadius: '50%',
          background: `radial-gradient(circle, ${item.accent}66, transparent)`,
          border: `1px solid ${item.accent}44`,
        }} />
        <div style={{
          width: '30px', height: '1px',
          background: `linear-gradient(to right, transparent, ${item.accent}, transparent)`,
        }} />
      </div>

      {/* Label */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 10 }}
        transition={{ duration: 0.3 }}
        style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          padding: '1.5rem',
          background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
        }}
      >
        <p style={{
          fontFamily: 'var(--font-serif)', fontSize: '1.1rem',
          color: 'var(--white)', fontStyle: 'italic',
        }}>{item.label}</p>
        <p style={{ fontSize: '0.65rem', letterSpacing: '0.15em', color: item.accent, textTransform: 'uppercase', marginTop: '0.2rem' }}>
          View Look
        </p>
      </motion.div>

      {/* Border on hover */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0 }}
        style={{
          position: 'absolute', inset: 0,
          border: `1px solid ${item.accent}44`,
          pointerEvents: 'none',
        }}
      />
    </motion.div>
  )
}

export default function Gallery() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [selected, setSelected] = useState(null)

  return (
    <section id="gallery" ref={ref} style={{ padding: '8rem 2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <p style={{ fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1rem' }}>
            Portfolio
          </p>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', fontWeight: 300, color: 'var(--white)' }}>
            The <em style={{ color: 'var(--gold)' }}>Gallery</em>
          </h2>
          <div style={{ width: '60px', height: '1px', background: 'linear-gradient(to right, transparent, var(--gold), transparent)', margin: '1.5rem auto 0' }} />
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: '4px',
          gridAutoRows: '220px',
        }}>
          {items.map((item, i) => (
            <GalleryCard key={item.id} item={item} onClick={setSelected} index={i} inView={inView} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          style={{ textAlign: 'center', marginTop: '3rem' }}
        >
          <a href="https://www.instagram.com/ayeshaallikhan/" target="_blank" rel="noopener noreferrer"
            style={{
              fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase',
              color: 'var(--gold)', textDecoration: 'none', borderBottom: '1px solid rgba(201,169,110,0.3)',
              paddingBottom: '2px', transition: 'border-color 0.3s',
            }}
            onMouseEnter={e => e.target.style.borderColor = 'var(--gold)'}
            onMouseLeave={e => e.target.style.borderColor = 'rgba(201,169,110,0.3)'}
          >
            View Full Portfolio on Instagram →
          </a>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            style={{
              position: 'fixed', inset: 0, zIndex: 200,
              background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(10px)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              style={{
                width: 'min(500px, 90vw)', aspectRatio: '3/4',
                background: selected.gradient, position: 'relative',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <div style={{
                width: '80px', height: '80px', borderRadius: '50%',
                background: `radial-gradient(circle, ${selected.accent}88, transparent)`,
                border: `1px solid ${selected.accent}66`,
              }} />
              <div style={{
                position: 'absolute', bottom: '2rem', left: '2rem',
              }}>
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', color: 'var(--white)', fontStyle: 'italic' }}>{selected.label}</p>
              </div>
              <button onClick={() => setSelected(null)} style={{
                position: 'absolute', top: '1rem', right: '1rem',
                background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)',
                color: 'var(--white)', cursor: 'pointer', padding: '0.5rem',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <X size={16} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
