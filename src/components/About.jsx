import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const stats = [
  { num: '500+', label: 'Happy Brides' },
  { num: '8+', label: 'Years Experience' },
  { num: '50+', label: 'Editorial Shoots' },
  { num: '100%', label: 'Satisfaction' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" ref={ref} style={{
      padding: '8rem 2rem', maxWidth: '1200px', margin: '0 auto',
    }}>
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '5rem', alignItems: 'center',
      }}>
        {/* Image side */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          style={{ position: 'relative' }}
        >
          <div style={{
            position: 'absolute', top: '-20px', left: '-20px', right: '20px', bottom: '20px',
            border: '1px solid rgba(201,169,110,0.25)', zIndex: 0,
          }} />
          <div style={{
            position: 'relative', zIndex: 1,
            background: 'linear-gradient(135deg, var(--card) 0%, #1a1410 100%)',
            aspectRatio: '3/4', display: 'flex', alignItems: 'center', justifyContent: 'center',
            overflow: 'hidden',
          }}>
            {/* Placeholder portrait */}
            <div style={{
              width: '100%', height: '100%',
              background: 'linear-gradient(160deg, #1a1410 0%, #2a1f18 40%, #1a1410 100%)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              gap: '1rem',
            }}>
              <div style={{
                width: '80px', height: '80px', borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--gold), var(--rose))',
                opacity: 0.6,
              }} />
              <p style={{ color: 'rgba(201,169,110,0.4)', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                @ayeshaallikhan
              </p>
            </div>
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%',
              background: 'linear-gradient(to top, rgba(10,10,10,0.8), transparent)',
            }} />
          </div>
          {/* Gold accent */}
          <div style={{
            position: 'absolute', bottom: '-10px', right: '-10px',
            width: '60px', height: '60px',
            background: 'linear-gradient(135deg, var(--gold), transparent)',
            opacity: 0.5,
          }} />
        </motion.div>

        {/* Text side */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, ease: 'easeOut', delay: 0.2 }}
        >
          <p style={{
            fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase',
            color: 'var(--gold)', marginBottom: '1rem',
          }}>About Me</p>

          <h2 style={{
            fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
            fontWeight: 300, lineHeight: 1.2, marginBottom: '1.5rem', color: 'var(--white)',
          }}>
            Art Meets <em style={{ color: 'var(--gold)' }}>Beauty</em>
          </h2>

          <p style={{
            color: 'var(--muted)', lineHeight: 1.9, fontSize: '0.88rem',
            marginBottom: '1.2rem',
          }}>
            With over 8 years of experience in the beauty industry, I specialize in creating
            transformative looks that celebrate each client's unique features. From intimate
            bridal moments to high-fashion editorial shoots, every face tells a story.
          </p>

          <p style={{
            color: 'var(--muted)', lineHeight: 1.9, fontSize: '0.88rem',
            marginBottom: '2.5rem',
          }}>
            Trained in advanced techniques across South Asian bridal, Western contemporary,
            and editorial artistry — I bring precision, passion, and luxury to every session.
          </p>

          {/* Stats */}
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem',
          }}>
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.1 }}
                style={{
                  padding: '1.2rem', border: '1px solid rgba(201,169,110,0.15)',
                  background: 'rgba(201,169,110,0.03)',
                }}
              >
                <div style={{
                  fontFamily: 'var(--font-serif)', fontSize: '2rem',
                  color: 'var(--gold)', fontWeight: 300, lineHeight: 1,
                }}>{s.num}</div>
                <div style={{ fontSize: '0.68rem', letterSpacing: '0.15em', color: 'var(--muted)', textTransform: 'uppercase', marginTop: '0.3rem' }}>{s.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
