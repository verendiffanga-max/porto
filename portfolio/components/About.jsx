'use client'

import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'

/* ── Info items (left column) ───────────────────────── */
const INFOS = [
  { label: 'Email',            value: 'ahmad.rizki@email.com'  },
  { label: 'Lokasi',           value: 'Jakarta, Indonesia'      },
  { label: 'Pengalaman',       value: '3+ Tahun'                },
  { label: 'Proyek Selesai',   value: '12+ Proyek'              },
]

/* ── Stats (right column) ───────────────────────────── */
const STATS = [
  { value: 12, suffix: '+', label: 'Proyek Selesai'   },
  { value: 8,  suffix: '+', label: 'Klien Puas'       },
  { value: 3,  suffix: '+', label: 'Tahun Pengalaman' },
]

/* ── Animated count-up ──────────────────────────────── */
function CountUp({ to, suffix }) {
  const ref         = useRef(null)
  const isInView    = useInView(ref, { once: true })
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!isInView) return
    let start = null
    const dur = 1800

    const step = (ts) => {
      if (!start) start = ts
      const progress = Math.min((ts - start) / dur, 1)
      const eased    = 1 - Math.pow(1 - progress, 3)
      setVal(Math.round(eased * to))
      if (progress < 1) requestAnimationFrame(step)
    }

    const id = requestAnimationFrame(step)
    return () => cancelAnimationFrame(id)
  }, [isInView, to])

  return <span ref={ref}>{val}{suffix}</span>
}

/* ── Shared animation variants ──────────────────────── */
const fadeUp = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0,  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }

export default function About() {
  const ref      = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" ref={ref} className="py-32 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Section label */}
        <motion.div
          variants={fadeUp} initial="hidden" animate={isInView ? 'visible' : 'hidden'}
          className="flex items-center gap-3 mb-14"
        >
          <span className="h-px w-10 bg-cyan-acc" />
          <span className="font-body text-cyan-acc text-xs tracking-widest uppercase">About</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* ── Left: text + info ───────────────── */}
          <motion.div variants={stagger} initial="hidden" animate={isInView ? 'visible' : 'hidden'}>

            <motion.h2 variants={fadeUp}
              className="font-display font-black text-4xl md:text-5xl tracking-tighter mb-6 leading-tight"
            >
              Tentang <span className="text-gradient">Saya</span>
            </motion.h2>

            <motion.p variants={fadeUp}
              className="font-body text-muted text-base md:text-lg leading-relaxed mb-3"
            >
              Saya seorang{' '}
              <span className="text-light font-semibold">Full-Stack Developer</span> yang
              bersemangat membangun produk digital yang tidak hanya fungsional, tetapi juga
              indah dan mudah digunakan.
            </motion.p>
            <motion.p variants={fadeUp}
              className="font-body text-muted text-base leading-relaxed mb-10"
            >
              Dengan pengalaman 3+ tahun berkolaborasi bersama berbagai klien dan tim, saya
              percaya bahwa kode yang baik adalah kode yang bercerita dan menciptakan dampak
              nyata bagi penggunanya.
            </motion.p>

            {/* Info grid */}
            <motion.div variants={stagger} className="grid sm:grid-cols-2 gap-3">
              {INFOS.map(({ label, value }) => (
                <motion.div
                  key={label}
                  variants={fadeUp}
                  className="glass rounded-2xl px-5 py-4 hover:border-cyan-acc/20 transition-colors duration-300"
                >
                  <p className="font-body text-[10px] text-muted uppercase tracking-wider mb-1">{label}</p>
                  <p className="font-body text-sm text-light font-medium">{value}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Right: stat cards ───────────────── */}
          <motion.div
            variants={stagger} initial="hidden" animate={isInView ? 'visible' : 'hidden'}
            className="flex flex-col gap-5"
          >
            {STATS.map(({ value, suffix, label }) => (
              <motion.div
                key={label}
                variants={fadeUp}
                whileHover={{ y: -4, scale: 1.01 }}
                className="glass rounded-3xl p-8 relative overflow-hidden group hover:border-violet-acc/20 transition-all duration-500"
              >
                {/* Glow */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-violet-acc/5 rounded-full blur-2xl group-hover:bg-violet-acc/10 transition-colors duration-500" />

                <div className="font-display font-black text-6xl md:text-7xl tracking-tighter text-gradient mb-1 relative z-10">
                  <CountUp to={value} suffix={suffix} />
                </div>
                <p className="font-body text-muted text-sm relative z-10">{label}</p>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  )
}
