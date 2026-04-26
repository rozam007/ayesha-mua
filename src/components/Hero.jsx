import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'

export default function Hero() {
  const canvasRef = useRef(null)

  // Particle effect
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let W = canvas.width = window.innerWidth
    let H = canvas.height = window.innerHeight
    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      r: Math.random() * 1.5 + 0.3,
      dx: (Math.random() - 0.5) * 0.3,
      dy: (Math.random() - 0.5) * 0.3,
      o: Math.random() * 0.5 + 0.1,
    }))

    let raf
    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      particles.forEach(p => {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(201,169,110,${p.o})`
        ctx.fill()
        p.x += p.dx; p.y += p.dy
        if (p.x < 0 || p.x > W) p.dx *= -1
        if (p.y < 0 || p.y > H) p.dy *= -1
      })
      raf = requestAnimationFrame(draw)
    }
    draw()

    const onResize = () => {
      W = canvas.width = window.innerWidth
      H = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', onResize)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize) }
  }, [])

  return (
    <section style={{
      position: 'relative', height: '100vh', display: 'flex',
      alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
    }}>
      {/* Gradient bg */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 60% 40%, rgba(201,169,110,0.08) 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, rgba(212,160,160,0.06) 0%, transparent 50%), var(--black)',
      }} />

      {/* Decorative lines */}
      <div style={{
        position: 'absolute', top: '15%', left: '8%', width: '1px', height: '35vh',
        background: 'linear-gradient(to bottom, transparent, var(--gold), transparent)',
        opacity: 0.4,
      }} />
      <div style={{
        position: 'absolute', top: '15%', right: '8%', width: '1px', height: '35vh',
        background: 'linear-gradient(to bottom, transparent, var(--gold), transparent)',
        opacity: 0.4,
      }} />

      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />

      <div style={{ position: 'relative', textAlign: 'center', padding: '0 1.5rem' }}>
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.5em' }}
          animate={{ opacity: 1, letterSpacing: '0.3em' }}
          transition={{ duration: 1.2, delay: 0.3 }}
          style={{
            fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase',
            color: 'var(--gold)', marginBottom: '1.5rem', fontWeight: 500,
          }}
        >
          Professional Makeup Artist
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          style={{
            fontFamily: 'var(--font-serif)', fontSize: 'clamp(3.5rem, 10vw, 8rem)',
            fontWeight: 300, lineHeight: 1.05, color: 'var(--white)',
            marginBottom: '0.2rem',
          }}
        >
          Ayesha
        </motion.h1>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          style={{
            fontFamily: 'var(--font-serif)', fontSize: 'clamp(3.5rem, 10vw, 8rem)',
            fontWeight: 300, lineHeight: 1.05,
            background: 'linear-gradient(135deg, var(--gold), var(--rose-light), var(--gold))',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            backgroundClip: 'text', marginBottom: '2rem',
            fontStyle: 'italic',
          }}
        >
          Ali Khan
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          style={{
            fontSize: '0.85rem', letterSpacing: '0.1em', color: 'var(--muted)',
            maxWidth: '420px', margin: '0 auto 3rem', lineHeight: 1.8,
          }}
        >
          Transforming beauty into art — bridal, editorial & luxury makeup experiences
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <a href="#contact" style={{
            padding: '0.9rem 2.5rem',
            background: 'linear-gradient(135deg, var(--gold), #b8935a)',
            color: 'var(--black)', textDecoration: 'none',
            fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase',
            fontWeight: 600, transition: 'transform 0.3s, box-shadow 0.3s',
            display: 'inline-block',
          }}
            onMouseEnter={e => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 8px 30px rgba(201,169,110,0.35)' }}
            onMouseLeave={e => { e.target.style.transform = 'none'; e.target.style.boxShadow = 'none' }}
          >Book a Session</a>

          <a href="#gallery" style={{
            padding: '0.9rem 2.5rem', border: '1px solid rgba(201,169,110,0.4)',
            color: 'var(--white)', textDecoration: 'none',
            fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase',
            fontWeight: 400, transition: 'all 0.3s', display: 'inline-block',
          }}
            onMouseEnter={e => { e.target.style.borderColor = 'var(--gold)'; e.target.style.color = 'var(--gold)' }}
            onMouseLeave={e => { e.target.style.borderColor = 'rgba(201,169,110,0.4)'; e.target.style.color = 'var(--white)' }}
          >View Portfolio</a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        style={{
          position: 'absolute', bottom: '2.5rem', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
        }}
      >
        <span style={{ fontSize: '0.6rem', letterSpacing: '0.2em', color: 'var(--muted)', textTransform: 'uppercase' }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, var(--gold), transparent)' }}
        />
      </motion.div>
    </section>
  )
}
