'use client'

import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa'

const SOCIALS = [
  { icon: FaGithub,    href: 'https://github.com',    label: 'GitHub'    },
  { icon: FaLinkedin,  href: 'https://linkedin.com',  label: 'LinkedIn'  },
  { icon: FaInstagram, href: 'https://instagram.com', label: 'Instagram' },
]

export default function Footer() {
  return (
    <footer className="bg-dark-2 border-t border-white/5 py-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Brand */}
        <div>
          <span className="font-display font-black text-xl tracking-tighter text-gradient">
            Portfolio.
          </span>
          <p className="font-body text-xs text-muted mt-1">
            © {new Date().getFullYear()} Ahmad Rizki. All rights reserved.
          </p>
        </div>

        {/* Socials */}
        <div className="flex items-center gap-4">
          {SOCIALS.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-muted hover:text-light hover:border-white/30 hover:-translate-y-0.5 transition-all duration-300"
            >
              <Icon size={15} />
            </a>
          ))}
        </div>

        {/* Back to top */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 text-muted hover:text-light hover:border-white/30 font-body text-xs transition-all duration-300 hover:-translate-y-0.5"
        >
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
          </svg>
          Kembali ke atas
        </button>

      </div>
    </footer>
  )
}
