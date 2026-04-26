import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = ['About', 'Services', 'Gallery', 'Testimonials', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: '1.2rem 3rem',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: scrolled ? 'rgba(10,10,10,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(201,169,110,0.15)' : 'none',
        transition: 'all 0.4s ease',
      }}
    >
      <a href="#" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', color: 'var(--gold)', letterSpacing: '0.08em', textDecoration: 'none' }}>
        Ayesha Ali Khan
      </a>

      {/* Desktop links */}
      <ul style={{ display: 'flex', gap: '2.5rem', listStyle: 'none', alignItems: 'center' }}
        className="nav-desktop">
        {links.map(l => (
          <li key={l}>
            <a href={`#${l.toLowerCase()}`} style={{
              color: 'var(--white)', textDecoration: 'none', fontSize: '0.72rem',
              letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 400,
              transition: 'color 0.3s',
            }}
              onMouseEnter={e => e.target.style.color = 'var(--gold)'}
              onMouseLeave={e => e.target.style.color = 'var(--white)'}
            >{l}</a>
          </li>
        ))}
        <li>
          <a href="#contact" style={{
            padding: '0.55rem 1.4rem', border: '1px solid var(--gold)',
            color: 'var(--gold)', textDecoration: 'none', fontSize: '0.72rem',
            letterSpacing: '0.18em', textTransform: 'uppercase',
            transition: 'all 0.3s',
          }}
            onMouseEnter={e => { e.target.style.background = 'var(--gold)'; e.target.style.color = 'var(--black)' }}
            onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.color = 'var(--gold)' }}
          >Book Now</a>
        </li>
      </ul>

      {/* Hamburger */}
      <button onClick={() => setOpen(!open)} style={{
        display: 'none', background: 'none', border: 'none', cursor: 'pointer',
        flexDirection: 'column', gap: '5px', padding: '4px',
      }} className="hamburger" aria-label="Menu">
        {[0,1,2].map(i => (
          <span key={i} style={{
            display: 'block', width: '24px', height: '1px',
            background: 'var(--gold)', transition: 'all 0.3s',
            transform: open && i === 0 ? 'rotate(45deg) translate(4px,4px)' :
                       open && i === 2 ? 'rotate(-45deg) translate(4px,-4px)' : 'none',
            opacity: open && i === 1 ? 0 : 1,
          }} />
        ))}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            style={{
              position: 'absolute', top: '100%', left: 0, right: 0,
              background: 'rgba(10,10,10,0.97)', backdropFilter: 'blur(20px)',
              padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem',
              borderBottom: '1px solid rgba(201,169,110,0.2)',
            }}>
            {links.map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} style={{
                color: 'var(--white)', textDecoration: 'none', fontSize: '0.8rem',
                letterSpacing: '0.2em', textTransform: 'uppercase',
              }}>{l}</a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
    </motion.nav>
  )
}
