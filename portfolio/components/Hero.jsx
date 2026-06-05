'use client'

import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa'

const SOCIALS = [
  { icon: FaGithub,    label: 'GitHub',    href: 'https://github.com'    },
  { icon: FaLinkedin,  label: 'LinkedIn',  href: 'https://linkedin.com'  },
  { icon: FaInstagram, label: 'Instagram', href: 'https://instagram.com' },
]

function scrollTo(href) {
  const el = document.querySelector(href)
  if (!el) return
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' })
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6"
    >
      {/* ── Animated background blobs ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ x: [0, 40, 0], y: [0, -50, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-32 -left-32 w-[550px] h-[550px] rounded-full bg-violet-acc/10 blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, -40, 0], y: [0, 50, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full bg-cyan-acc/10 blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, 20, 0], y: [0, 25, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-violet-acc/5 blur-[90px]"
        />

        {/* Grid pattern */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse at center, black 20%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 20%, transparent 75%)',
          }}
        />
      </div>

      {/* ── Main content ── */}
      <div className="relative z-10 text-center max-w-4xl mx-auto">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 2.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-acc/25 bg-cyan-acc/5 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-cyan-acc animate-pulse" />
          <span className="text-cyan-acc text-xs font-body font-medium tracking-widest uppercase">
            Portfolio 2025
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 2.65, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-black leading-none tracking-tighter mb-6"
          style={{ fontSize: 'clamp(3.5rem, 11vw, 8.5rem)' }}
        >
          <span className="text-light">Ahmad</span>
          <br />
          <span className="text-gradient">Rizki</span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 2.85, ease: [0.16, 1, 0.3, 1] }}
          className="font-body text-muted text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed"
        >
          Membangun pengalaman digital yang berarti dengan kode dan kreativitas.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 3.05 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
        >
          <button
            onClick={() => scrollTo('#contact')}
            className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-cyan-acc to-violet-acc text-dark font-body font-bold text-sm tracking-wide overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(0,245,196,0.35)]"
          >
            Hubungi Saya
          </button>
          <button
            onClick={() => scrollTo('#projects')}
            className="px-8 py-4 rounded-full border border-white/10 text-light font-body font-medium text-sm tracking-wide hover:border-white/30 hover:bg-white/5 transition-all duration-300"
          >
            Lihat Proyek ↗
          </button>
        </motion.div>

        {/* Social icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 3.25 }}
          className="flex items-center justify-center gap-5"
        >
          {SOCIALS.map(({ icon: Icon, label, href }) => (
            <div key={label} className="relative group">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 text-muted hover:border-cyan-acc/50 hover:text-cyan-acc hover:bg-cyan-acc/10 transition-all duration-300"
              >
                <Icon size={16} />
              </a>
              {/* Tooltip */}
              <span className="absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg text-[11px] font-body bg-dark-3 border border-white/10 text-light opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
                {label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.6 }}
        onClick={() => scrollTo('#about')}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted hover:text-light transition-colors"
      >
        <span className="font-body text-[10px] tracking-widest uppercase">Scroll</span>
        <motion.svg
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-4 h-4"
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </motion.svg>
      </motion.button>
    </section>
  )
}
