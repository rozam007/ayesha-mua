import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { Quote } from 'lucide-react'

const reviews = [
  {
    name: 'Sana Malik',
    role: 'Bride',
    text: 'Ayesha made me feel like an absolute queen on my wedding day. The makeup lasted 12 hours and looked flawless in every photo. I couldn\'t have asked for more.',
    stars: 5,
  },
  {
    name: 'Zara Ahmed',
    role: 'Editorial Client',
    text: 'Working with Ayesha on our fashion shoot was incredible. She understood the vision immediately and delivered looks that were beyond what we imagined.',
    stars: 5,
  },
  {
    name: 'Hira Baig',
    role: 'Engagement Shoot',
    text: 'The most talented MUA I\'ve ever worked with. She has an eye for detail that is unmatched. My engagement photos are absolutely stunning.',
    stars: 5,
  },
  {
    name: 'Nadia Khan',
    role: 'Party Glam',
    text: 'I\'ve been going to Ayesha for every event for 3 years now. She always knows exactly what will suit me and the results are always breathtaking.',
    stars: 5,
  },
  {
    name: 'Fatima Raza',
    role: 'Bridal Party',
    text: 'She did makeup for my entire bridal party and every single one of us looked stunning. Professional, punctual, and incredibly talented.',
    stars: 5,
  },
]

export default function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [active, setActive] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setActive(a => (a + 1) % reviews.length), 4000)
    return () => clearInterval(t)
  }, [])

  return (
    <section id="testimonials" ref={ref} style={{
      padding: '8rem 2rem',
      background: 'linear-gradient(180deg, var(--black) 0%, var(--deep) 100%)',
      overflow: 'hidden',
    }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          style={{ textAlign: 'center', marginBottom: '5rem' }}
        >
          <p style={{ fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1rem' }}>
            Kind Words
          </p>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', fontWeight: 300, color: 'var(--white)' }}>
            Client <em style={{ color: 'var(--gold)' }}>Stories</em>
          </h2>
          <div style={{ width: '60px', height: '1px', background: 'linear-gradient(to right, transparent, var(--gold), transparent)', margin: '1.5rem auto 0' }} />
        </motion.div>

        {/* Main testimonial */}
        <div style={{ position: 'relative', minHeight: '280px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
              style={{ textAlign: 'center', padding: '0 2rem' }}
            >
              <Quote size={32} style={{ color: 'var(--gold)', opacity: 0.4, margin: '0 auto 2rem' }} />

              <p style={{
                fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
                fontWeight: 300, fontStyle: 'italic', lineHeight: 1.7,
                color: 'var(--white)', marginBottom: '2rem',
              }}>
                "{reviews[active].text}"
              </p>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '4px', marginBottom: '1rem' }}>
                {Array.from({ length: reviews[active].stars }).map((_, i) => (
                  <span key={i} style={{ color: 'var(--gold)', fontSize: '0.8rem' }}>★</span>
                ))}
              </div>

              <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem', color: 'var(--white)', marginBottom: '0.2rem' }}>
                {reviews[active].name}
              </p>
              <p style={{ fontSize: '0.68rem', letterSpacing: '0.15em', color: 'var(--gold)', textTransform: 'uppercase' }}>
                {reviews[active].role}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.6rem', marginTop: '3rem' }}>
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              style={{
                width: i === active ? '24px' : '6px',
                height: '6px',
                background: i === active ? 'var(--gold)' : 'rgba(201,169,110,0.3)',
                border: 'none', cursor: 'pointer', padding: 0,
                transition: 'all 0.3s',
              }}
            />
          ))}
        </div>

        {/* Mini cards */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          style={{
            display: 'flex', gap: '1rem', marginTop: '4rem',
            overflowX: 'auto', paddingBottom: '0.5rem',
            scrollbarWidth: 'none',
          }}
        >
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              onClick={() => setActive(i)}
              whileHover={{ y: -4 }}
              style={{
                minWidth: '160px', padding: '1.2rem',
                border: `1px solid ${i === active ? 'rgba(201,169,110,0.5)' : 'rgba(201,169,110,0.1)'}`,
                background: i === active ? 'rgba(201,169,110,0.05)' : 'transparent',
                cursor: 'pointer', transition: 'all 0.3s', flexShrink: 0,
              }}
            >
              <p style={{ fontSize: '0.78rem', color: 'var(--white)', marginBottom: '0.2rem', fontFamily: 'var(--font-serif)' }}>{r.name}</p>
              <p style={{ fontSize: '0.62rem', color: 'var(--gold)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{r.role}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
