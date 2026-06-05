'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

const PROJECTS = [
  {
    id: 1,
    title:       'NusantaraShop',
    description: 'Platform e-commerce modern dengan fitur realtime cart, payment gateway Stripe, dan dashboard admin yang komprehensif untuk manajemen produk & pesanan.',
    tags:        ['Next.js', 'TypeScript', 'Prisma', 'Stripe', 'PostgreSQL'],
    fromColor:   'from-cyan-acc/20',
    toColor:     'to-violet-acc/20',
    accent:      '#00F5C4',
    github:      'https://github.com',
  },
  {
    id: 2,
    title:       'Archipelago CMS',
    description: 'Headless CMS berbasis Next.js dengan dukungan multi-bahasa, editor WYSIWYG, manajemen media, dan GraphQL API yang fleksibel untuk berbagai platform.',
    tags:        ['React', 'Node.js', 'MongoDB', 'GraphQL', 'AWS S3'],
    fromColor:   'from-violet-acc/20',
    toColor:     'to-pink-500/20',
    accent:      '#B14EFF',
    github:      'https://github.com',
  },
  {
    id: 3,
    title:       'FinTrack Dashboard',
    description: 'Dashboard manajemen keuangan personal dengan visualisasi data interaktif, laporan otomatis bulanan, dan integrasi dengan berbagai rekening bank.',
    tags:        ['React', 'Tailwind', 'Chart.js', 'Firebase', 'Zustand'],
    fromColor:   'from-emerald-500/20',
    toColor:     'to-cyan-acc/20',
    accent:      '#10B981',
    github:      'https://github.com',
  },
]

export default function Projects() {
  const ref      = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" ref={ref} className="py-32 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-4"
          >
            <span className="h-px w-10 bg-cyan-acc" />
            <span className="font-body text-cyan-acc text-xs tracking-widest uppercase">Work</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-black text-4xl md:text-5xl tracking-tighter"
          >
            Proyek <span className="text-gradient">Unggulan</span>
          </motion.h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map(({ id, title, description, tags, fromColor, toColor, accent, github }, i) => (
            <motion.article
              key={id}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass rounded-3xl overflow-hidden group cursor-pointer hover:border-white/15 transition-all duration-500"
              style={{ '--accent': accent }}
            >
              {/* Gradient image placeholder */}
              <div className={`relative h-52 bg-gradient-to-br ${fromColor} ${toColor} flex items-center justify-center overflow-hidden`}>
                <div className="absolute inset-0 bg-dark/20" />
                {/* Large number */}
                <span
                  className="relative font-display font-black text-[6rem] leading-none tracking-tighter opacity-10 group-hover:opacity-20 transition-opacity duration-500 select-none"
                  style={{ color: accent }}
                >
                  {String(id).padStart(2, '0')}
                </span>
                {/* Inner glow on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ boxShadow: `inset 0 0 80px ${accent}25` }}
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display font-bold text-xl tracking-tight text-light mb-3 group-hover:text-gradient transition-all duration-300">
                  {title}
                </h3>
                <p className="font-body text-sm text-muted leading-relaxed mb-5">
                  {description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-body text-[11px] font-medium px-3 py-1 rounded-full border border-white/10 text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action buttons */}
                <div className="flex items-center gap-3">
                  <a
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 text-muted hover:text-light hover:border-white/30 text-xs font-body font-medium transition-all duration-300"
                  >
                    <FaGithub size={13} /> GitHub
                  </a>
                  <button
                    onClick={() => alert(`Demo "${title}" — belum di-deploy (simulasi).`)}
                    className="flex items-center gap-2 px-4 py-2 rounded-full text-dark text-xs font-body font-bold transition-all duration-300 hover:opacity-90 hover:scale-105"
                    style={{ backgroundColor: accent }}
                  >
                    <FaExternalLinkAlt size={11} /> Live Demo
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
