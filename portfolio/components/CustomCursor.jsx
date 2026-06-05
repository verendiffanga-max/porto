'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function CustomCursor() {
  const [pos,     setPos]     = useState({ x: -100, y: -100 })
  const [hover,   setHover]   = useState(false)
  const [mounted, setMounted] = useState(false)
  const [isFine,  setIsFine]  = useState(false)

  useEffect(() => {
    setMounted(true)
    setIsFine(window.matchMedia('(pointer: fine)').matches)

    const onMove = (e) => setPos({ x: e.clientX, y: e.clientY })
    const onOver = (e) => setHover(!!e.target.closest('a,button,[role="button"]'))

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover',  onOver)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover',  onOver)
    }
  }, [])

  if (!mounted || !isFine) return null

  const ringSize = hover ? 40 : 24

  return (
    <>
      {/* Outer ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-cyan-acc/60 pointer-events-none z-[9998]"
        animate={{
          x: pos.x - ringSize / 2,
          y: pos.y - ringSize / 2,
          width:  ringSize,
          height: ringSize,
        }}
        transition={{ type: 'spring', stiffness: 180, damping: 22, mass: 0.1 }}
      />
      {/* Inner dot */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-cyan-acc pointer-events-none z-[9998]"
        animate={{ x: pos.x - 3, y: pos.y - 3 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30, mass: 0.05 }}
      />
    </>
  )
}
