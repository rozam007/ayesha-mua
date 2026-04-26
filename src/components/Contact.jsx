import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Phone, Mail, MapPin, Send } from 'lucide-react'

const InstagramIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
  </svg>
)

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [form, setForm] = useState({ name: '', email: '', service: '', date: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 4000)
    setForm({ name: '', email: '', service: '', date: '', message: '' })
  }

  const inputStyle = {
    width: '100%', padding: '0.9rem 1rem',
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(201,169,110,0.2)',
    color: 'var(--white)', fontSize: '0.82rem',
    fontFamily: 'var(--font-sans)', outline: 'none',
    transition: 'border-color 0.3s',
  }

  return (
    <section id="contact" ref={ref} style={{ padding: '8rem 2rem 4rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          style={{ textAlign: 'center', marginBottom: '5rem' }}
        >
          <p style={{ fontSize: '0.68rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1rem' }}>
            Get In Touch
          </p>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', fontWeight: 300, color: 'var(--white)' }}>
            Book Your <em style={{ color: 'var(--gold)' }}>Session</em>
          </h2>
          <div style={{ width: '60px', height: '1px', background: 'linear-gradient(to right, transparent, var(--gold), transparent)', margin: '1.5rem auto 0' }} />
        </motion.div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '4rem', alignItems: 'start',
        }}>
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', fontWeight: 300, color: 'var(--white)', marginBottom: '1rem' }}>
              Let's Create Something Beautiful
            </h3>
            <p style={{ color: 'var(--muted)', fontSize: '0.85rem', lineHeight: 1.9, marginBottom: '2.5rem' }}>
              Ready to look and feel your absolute best? Reach out to discuss your vision,
              check availability, and secure your date.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', marginBottom: '2.5rem' }}>
              {[
                { icon: InstagramIcon, label: '@ayeshaallikhan', href: 'https://www.instagram.com/ayeshaallikhan/' },
                { icon: Phone, label: '+92 300 0000000', href: 'tel:+923000000000' },
                { icon: Mail, label: 'ayesha@example.com', href: 'mailto:ayesha@example.com' },
                { icon: MapPin, label: 'Karachi, Pakistan', href: null },
              ].map(({ icon: Icon, label, href }) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{
                    width: '36px', height: '36px', border: '1px solid rgba(201,169,110,0.25)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'var(--gold)', flexShrink: 0,
                  }}>
                    <Icon size={14} strokeWidth={1.5} />
                  </div>
                  {href ? (
                    <a href={href} target="_blank" rel="noopener noreferrer" style={{
                      color: 'var(--muted)', fontSize: '0.82rem', textDecoration: 'none',
                      transition: 'color 0.3s',
                    }}
                      onMouseEnter={e => e.target.style.color = 'var(--gold)'}
                      onMouseLeave={e => e.target.style.color = 'var(--muted)'}
                    >{label}</a>
                  ) : (
                    <span style={{ color: 'var(--muted)', fontSize: '0.82rem' }}>{label}</span>
                  )}
                </div>
              ))}
            </div>

            {/* Decorative quote */}
            <div style={{
              padding: '1.5rem', border: '1px solid rgba(201,169,110,0.15)',
              background: 'rgba(201,169,110,0.03)',
            }}>
              <p style={{
                fontFamily: 'var(--font-serif)', fontSize: '1rem', fontStyle: 'italic',
                color: 'var(--white)', lineHeight: 1.7,
              }}>
                "Every woman deserves to feel like the most beautiful version of herself."
              </p>
              <p style={{ fontSize: '0.65rem', color: 'var(--gold)', letterSpacing: '0.15em', textTransform: 'uppercase', marginTop: '0.8rem' }}>
                — Ayesha Ali Khan
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <input
                  placeholder="Your Name"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  required
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = 'rgba(201,169,110,0.6)'}
                  onBlur={e => e.target.style.borderColor = 'rgba(201,169,110,0.2)'}
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  required
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = 'rgba(201,169,110,0.6)'}
                  onBlur={e => e.target.style.borderColor = 'rgba(201,169,110,0.2)'}
                />
              </div>

              <select
                value={form.service}
                onChange={e => setForm({ ...form, service: e.target.value })}
                required
                style={{ ...inputStyle, cursor: 'pointer' }}
                onFocus={e => e.target.style.borderColor = 'rgba(201,169,110,0.6)'}
                onBlur={e => e.target.style.borderColor = 'rgba(201,169,110,0.2)'}
              >
                <option value="" style={{ background: '#111' }}>Select Service</option>
                <option value="bridal" style={{ background: '#111' }}>Bridal Makeup</option>
                <option value="editorial" style={{ background: '#111' }}>Editorial & Shoots</option>
                <option value="party" style={{ background: '#111' }}>Party & Event</option>
                <option value="engagement" style={{ background: '#111' }}>Engagement Glam</option>
                <option value="airbrush" style={{ background: '#111' }}>Airbrush Makeup</option>
                <option value="lesson" style={{ background: '#111' }}>Makeup Lesson</option>
              </select>

              <input
                type="date"
                value={form.date}
                onChange={e => setForm({ ...form, date: e.target.value })}
                style={{ ...inputStyle, colorScheme: 'dark' }}
                onFocus={e => e.target.style.borderColor = 'rgba(201,169,110,0.6)'}
                onBlur={e => e.target.style.borderColor = 'rgba(201,169,110,0.2)'}
              />

              <textarea
                placeholder="Tell me about your vision..."
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                rows={5}
                style={{ ...inputStyle, resize: 'vertical' }}
                onFocus={e => e.target.style.borderColor = 'rgba(201,169,110,0.6)'}
                onBlur={e => e.target.style.borderColor = 'rgba(201,169,110,0.2)'}
              />

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  padding: '1rem 2rem',
                  background: sent ? 'rgba(201,169,110,0.2)' : 'linear-gradient(135deg, var(--gold), #b8935a)',
                  border: sent ? '1px solid var(--gold)' : 'none',
                  color: sent ? 'var(--gold)' : 'var(--black)',
                  fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase',
                  fontWeight: 600, cursor: 'pointer', fontFamily: 'var(--font-sans)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem',
                  transition: 'all 0.3s',
                }}
              >
                <Send size={14} />
                {sent ? 'Message Sent — I\'ll be in touch soon' : 'Send Enquiry'}
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          style={{
            marginTop: '6rem', paddingTop: '2rem',
            borderTop: '1px solid rgba(201,169,110,0.1)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            flexWrap: 'wrap', gap: '1rem',
          }}
        >
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: 'var(--gold)' }}>
            Ayesha Ali Khan
          </p>
          <p style={{ fontSize: '0.68rem', color: 'var(--muted)', letterSpacing: '0.1em' }}>
            © 2026 · Professional Makeup Artist · Karachi, Pakistan
          </p>
          <a href="https://www.instagram.com/ayeshaallikhan/" target="_blank" rel="noopener noreferrer"
            style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              color: 'var(--muted)', textDecoration: 'none', fontSize: '0.72rem',
              letterSpacing: '0.1em', transition: 'color 0.3s',
            }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--gold)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
          >
            <InstagramIcon size={14} /> @ayeshaallikhan
          </a>
        </motion.div>
      </div>
    </section>
  )
}
