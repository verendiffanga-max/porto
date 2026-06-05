'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiSend } from 'react-icons/fi'

const CONTACT_INFO = [
  {
    emoji: '📍',
    label: 'Alamat',
    value: 'Jl. Kemang Raya No.12, Jakarta Selatan 12730',
  },
  {
    emoji: '📧',
    label: 'Email',
    value: 'ahmad.rizki@email.com',
  },
  {
    emoji: '📱',
    label: 'Telepon',
    value: '+62 812 3456 7890',
  },
  {
    emoji: '🕐',
    label: 'Jam Kerja',
    value: 'Senin – Jumat, 09.00 – 17.00 WIB',
  },
]

const fadeUp = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0,  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}

export default function Contact() {
  const ref      = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  const [form,    setForm]    = useState({ name: '', email: '', message: '' })
  const [errors,  setErrors]  = useState({})
  const [loading, setLoading] = useState(false)
  const [sent,    setSent]    = useState(false)

  /* Simple validation */
  const validate = () => {
    const e = {}
    if (!form.name.trim())                          e.name    = 'Nama wajib diisi.'
    if (!form.email.trim())                         e.email   = 'Email wajib diisi.'
    else if (!/\S+@\S+\.\S+/.test(form.email))     e.email   = 'Format email tidak valid.'
    if (!form.message.trim())                       e.message = 'Pesan wajib diisi.'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1800)) // simulate API call
    setLoading(false)
    setSent(true)
    setTimeout(() => {
      setSent(false)
      setForm({ name: '', email: '', message: '' })
    }, 3500)
  }

  const inputClass = (err) =>
    `w-full glass rounded-2xl px-5 py-4 font-body text-sm text-light placeholder:text-muted/40 outline-none transition-all duration-300 focus:border-cyan-acc/50 ${
      err ? 'border-red-500/50' : ''
    }`

  return (
    <section id="contact" ref={ref} className="py-32 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-16">
          <motion.div
            initial="hidden" animate={isInView ? 'visible' : 'hidden'} variants={fadeUp}
            className="flex items-center gap-3 mb-4"
          >
            <span className="h-px w-10 bg-cyan-acc" />
            <span className="font-body text-cyan-acc text-xs tracking-widest uppercase">Contact</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-black text-4xl md:text-5xl tracking-tighter"
          >
            Hubungi <span className="text-gradient">Saya</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* ── Left: info ──────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p className="font-body text-muted text-lg leading-relaxed mb-10">
              Tertarik berkolaborasi atau punya proyek yang ingin dikerjakan bersama?
              Jangan ragu untuk menghubungi saya — saya siap mendengarkan ide-ide menarikmu!
            </p>

            <div className="flex flex-col gap-5">
              {CONTACT_INFO.map(({ emoji, label, value }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="flex items-start gap-5 group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-cyan-acc/10 border border-cyan-acc/20 flex items-center justify-center flex-shrink-0 text-xl group-hover:bg-cyan-acc/20 transition-colors duration-300">
                    {emoji}
                  </div>
                  <div className="pt-0.5">
                    <p className="font-body text-[10px] text-muted uppercase tracking-wider mb-0.5">{label}</p>
                    <p className="font-body text-sm text-light font-medium leading-snug">{value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ── Right: form ─────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>

              {/* Name */}
              <div>
                <label className="font-body text-[10px] text-muted mb-2 block tracking-widest uppercase">
                  Nama
                </label>
                <motion.input
                  whileFocus={{ scale: 1.01 }}
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Ahmad Rizki"
                  className={inputClass(errors.name)}
                />
                {errors.name && (
                  <p className="font-body text-xs text-red-400 mt-1.5">{errors.name}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="font-body text-[10px] text-muted mb-2 block tracking-widest uppercase">
                  Email
                </label>
                <motion.input
                  whileFocus={{ scale: 1.01 }}
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="kamu@email.com"
                  className={inputClass(errors.email)}
                />
                {errors.email && (
                  <p className="font-body text-xs text-red-400 mt-1.5">{errors.email}</p>
                )}
              </div>

              {/* Message */}
              <div>
                <label className="font-body text-[10px] text-muted mb-2 block tracking-widest uppercase">
                  Pesan
                </label>
                <motion.textarea
                  whileFocus={{ scale: 1.01 }}
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Halo, saya ingin berdiskusi tentang..."
                  className={`${inputClass(errors.message)} resize-none`}
                />
                {errors.message && (
                  <p className="font-body text-xs text-red-400 mt-1.5">{errors.message}</p>
                )}
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={loading || sent}
                className="flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-acc to-violet-acc text-dark font-body font-bold text-sm tracking-wide disabled:opacity-70 transition-opacity"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-dark/40 border-t-dark rounded-full animate-spin" />
                    Mengirim...
                  </>
                ) : sent ? (
                  <>✓ Pesan Terkirim!</>
                ) : (
                  <>
                    <FiSend size={15} /> Kirim Pesan
                  </>
                )}
              </motion.button>

            </form>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
