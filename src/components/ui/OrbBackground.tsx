import { motion } from 'framer-motion'

interface Orb { size: number; color: string; top: string; left?: string; right?: string; delay?: number }

const orbs: Orb[] = [
  { size: 600, color: 'rgba(255,77,141,0.08)',  top: '-140px', left: '-140px', delay: 0 },
  { size: 500, color: 'rgba(185,79,255,0.07)',  top: 'auto',   right: '-100px', delay: 2.5 },
  { size: 350, color: 'rgba(255,77,141,0.05)',  top: '40%',   left: '55%',  delay: 1.2 },
]

export default function OrbBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {orbs.map((o, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: o.size, height: o.size,
            background: o.color,
            filter: 'blur(100px)',
            top: o.top === 'auto' ? undefined : o.top,
            bottom: o.top === 'auto' ? '-100px' : undefined,
            left: o.left, right: o.right,
          }}
          animate={{ opacity: [0.4, 0.75, 0.4], filter: ['blur(60px)', 'blur(80px)', 'blur(60px)'] }}
          transition={{ duration: 7, repeat: Infinity, delay: o.delay, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}
