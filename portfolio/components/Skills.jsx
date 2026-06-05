'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  SiReact, SiNextdotjs, SiTailwindcss, SiTypescript,
  SiNodedotjs, SiMongodb, SiPostgresql, SiGit,
  SiFigma, SiDocker, SiFirebase, SiGraphql,
  SiPrisma, SiVercel, SiPython,
} from 'react-icons/si'

const SKILLS = [
  { name: 'React',        Icon: SiReact,      color: '#61DAFB', level: 95 },
  { name: 'Next.js',      Icon: SiNextdotjs,  color: '#FFFFFF', level: 90 },
  { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#38BDF8', level: 95 },
  { name: 'TypeScript',   Icon: SiTypescript, color: '#3178C6', level: 85 },
  { name: 'Node.js',      Icon: SiNodedotjs,  color: '#68A063', level: 80 },
  { name: 'MongoDB',      Icon: SiMongodb,    color: '#4DB33D', level: 75 },
  { name: 'PostgreSQL',   Icon: SiPostgresql, color: '#336791', level: 75 },
  { name: 'Git',          Icon: SiGit,        color: '#F05032', level: 90 },
  { name: 'Figma',        Icon: SiFigma,      color: '#F24E1E', level: 82 },
  { name: 'Docker',       Icon: SiDocker,     color: '#2496ED', level: 65 },
  { name: 'Firebase',     Icon: SiFirebase,   color: '#FFCA28', level: 70 },
  { name: 'GraphQL',      Icon: SiGraphql,    color: '#E10098', level: 65 },
  { name: 'Prisma',       Icon: SiPrisma,     color: '#A78BFA', level: 75 },
  { name: 'Vercel',       Icon: SiVercel,     color: '#FFFFFF', level: 90 },
  { name: 'Python',       Icon: SiPython,     color: '#3776AB', level: 60 },
]

export default function Skills() {
  const ref      = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" ref={ref} className="py-32 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3 mb-4"
          >
            <span className="h-px w-10 bg-cyan-acc" />
            <span className="font-body text-cyan-acc text-xs tracking-widest uppercase">Expertise</span>
            <span className="h-px w-10 bg-cyan-acc" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-black text-4xl md:text-5xl tracking-tighter"
          >
            Keahlian &amp; <span className="text-gradient">Tools</span>
          </motion.h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {SKILLS.map(({ name, Icon, color, level }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 1.06, rotate: 1 }}
              className="glass rounded-2xl p-5 flex flex-col items-center gap-3 group hover:border-white/20 transition-all duration-300"
            >
              {/* Icon container */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: `${color}18` }}
              >
                <Icon size={24} style={{ color }} />
              </div>

              {/* Name */}
              <span className="font-body text-xs font-medium text-muted group-hover:text-light transition-colors text-center leading-tight">
                {name}
              </span>

              {/* Level bar */}
              <div className="w-full h-0.5 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${level}%` } : {}}
                  transition={{ duration: 1.2, delay: i * 0.05 + 0.4 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: color }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
