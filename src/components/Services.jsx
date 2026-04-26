import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Sparkles, Camera, Heart, Star, Crown, Palette } from 'lucide-react'

const services = [
  {
    icon: Crown,
    title: 'Bridal Makeup',
    desc: 'Your wedding day deserves perfection. Full bridal packages including trials, day-of glam, and touch-up kits.',
    price: 'From PKR 25,000',
    tag: 'Most Popular',
  },
  {
    icon: Camera,
    title: 'Editorial & Shoots',
    desc: 'High-fashion, editorial, and commercial photography makeup. Bold, artistic, and camera-ready.',
    price: 'From PKR 15,000',
    tag: null,
  },
  {
    icon: Sparkles,
    title: 'Party & Event',
    desc: 'Glamorous looks for weddings, galas, birthdays, and special occasions. Long-lasting and luminous.',
    price: 'From PKR 8,000',
    tag: null,
  },
  {
    icon: Heart,
    title: 'Engagement Glam',
    desc: 'Soft, romantic looks for your engagement ceremony. Dewy skin, defined eyes, and timeless elegance.',
    price: 'From PKR 12,000',
    tag: null,
  },
  {
    icon: Palette,
    title: 'Airbrush Makeup',
    desc: 'Flawless, lightweight airbrush finish that photographs beautifully and lasts all day.',
    price: 'From PKR 18,000',
    tag: 'Premium',
  },
  {
    icon: Star,
    title: 'Makeup Lessons',
    desc: 'One-on-one personalized tutorials to master your everyday look or a specific technique.',
    price: 'From PKR 10,000',
    tag: null,
  },
]

export default function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="services" ref={ref} style={{
      padding: '8rem 2rem',
      background: 'linear-gradient(180deg, var(--black) 0%, var(--deep) 50%, var(--black) 100%)',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '5rem' }}
        >
          <p style={{
            fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase',
            color: 'var(--gold)', marginBottom: '1rem',
          }}>What I Offer</p>
          <h2 style={{
            fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
            fontWeight: 300, color: 'var(--white)',
          }}>
            Luxury <em style={{ color: 'var(--gold)' }}>Services</em>
          </h2>
          <div style={{
            width: '60px', height: '1px',
            background: 'linear-gradient(to right, transparent, var(--gold), transparent)',
            margin: '1.5rem auto 0',
          }} />
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '1.5px',
          background: 'rgba(201,169,110,0.1)',
        }}>
          {services.map((s, i) => {
            const Icon = s.icon
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                style={{
                  background: 'var(--deep)', padding: '2.5rem',
                  position: 'relative', overflow: 'hidden',
                  cursor: 'default', transition: 'background 0.3s',
                  group: true,
                }}
                whileHover={{ background: '#161616' }}
              >
                {s.tag && (
                  <span style={{
                    position: 'absolute', top: '1.5rem', right: '1.5rem',
                    fontSize: '0.6rem', letterSpacing: '0.15em', textTransform: 'uppercase',
                    color: 'var(--black)', background: 'var(--gold)',
                    padding: '0.25rem 0.6rem',
                  }}>{s.tag}</span>
                )}

                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  style={{
                    width: '48px', height: '48px', marginBottom: '1.5rem',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    border: '1px solid rgba(201,169,110,0.3)',
                    color: 'var(--gold)',
                  }}
                >
                  <Icon size={20} strokeWidth={1} />
                </motion.div>

                <h3 style={{
                  fontFamily: 'var(--font-serif)', fontSize: '1.4rem',
                  fontWeight: 400, color: 'var(--white)', marginBottom: '0.8rem',
                }}>{s.title}</h3>

                <p style={{
                  color: 'var(--muted)', fontSize: '0.82rem', lineHeight: 1.8,
                  marginBottom: '1.5rem',
                }}>{s.desc}</p>

                <div style={{
                  fontSize: '0.75rem', color: 'var(--gold)', letterSpacing: '0.1em',
                  fontWeight: 500,
                }}>{s.price}</div>

                {/* Hover line */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  style={{
                    position: 'absolute', bottom: 0, left: 0, right: 0,
                    height: '2px',
                    background: 'linear-gradient(to right, var(--gold), var(--rose))',
                    transformOrigin: 'left',
                  }}
                />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
