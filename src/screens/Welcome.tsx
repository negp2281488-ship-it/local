import { motion } from 'framer-motion'
import { ArrowRight, Shield, Zap } from 'lucide-react'
import OrbBackground from '../components/ui/OrbBackground'
import { useStore } from '../store/useStore'

const floatCards = [
  { w: 140, h: 190, top: '6%',  left: '3%',  delay: 0,   grad: 'linear-gradient(160deg,#2e0f1a,#5a1040)', emoji: '🌸', blur: false },
  { w: 120, h: 165, top: '50%', left: '6%',  delay: 1.2, grad: 'linear-gradient(160deg,#0f1a2e,#102050)', emoji: '✨', blur: true  },
  { w: 110, h: 150, top: '78%', left: '15%', delay: 0.4, grad: 'linear-gradient(160deg,#2e1f0f,#503010)', emoji: '💫', blur: false },
  { w: 140, h: 190, top: '5%',  right: '3%', delay: 0.7, grad: 'linear-gradient(160deg,#0f2e1a,#105025)', emoji: '🌺', blur: false },
  { w: 120, h: 165, top: '48%', right: '5%', delay: 1.8, grad: 'linear-gradient(160deg,#1a0f2e,#301060)', emoji: '🦋', blur: true  },
  { w: 105, h: 145, top: '76%', right:'13%', delay: 0.2, grad: 'linear-gradient(160deg,#2e1a0f,#602010)', emoji: '🌙', blur: false },
]

const features = [
  { icon: <Zap size={14} />, text: 'Живые AI-девушки' },
  { icon: <Shield size={14} />, text: 'Полная конфиденциальность' },
]

export default function Welcome() {
  const setScreen = useStore(s => s.setScreen)

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-bg-deep">
      <OrbBackground />

      {/* Floating cards */}
      {floatCards.map((c, i) => (
        <motion.div
          key={i}
          className="absolute rounded-2xl overflow-hidden border border-white/5"
          style={{
            width: c.w, height: c.h,
            top: c.top, left: c.left, right: c.right,
            background: c.grad,
          }}
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 8 + i, repeat: Infinity, ease: 'easeInOut', delay: c.delay }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.22 }}
        >
          {c.blur && (
            <div className="absolute inset-0" style={{ backdropFilter: 'blur(8px)', background: 'rgba(7,6,13,0.3)' }} />
          )}
          <div className="absolute inset-0 flex items-center justify-center text-4xl opacity-70">
            {c.blur ? '🔒' : c.emoji}
          </div>
        </motion.div>
      ))}

      {/* Content */}
      <motion.div
        className="relative z-10 flex max-w-[480px] flex-col items-center px-6 text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Logo */}
        <motion.div
          className="mb-5 flex items-center gap-3"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7 }}
        >
          <div className="h-14 w-14 rounded-2xl overflow-hidden flex-shrink-0"
            style={{ boxShadow: '0 0 28px rgba(185,79,255,0.35), 0 0 60px rgba(255,77,141,0.12)' }}>
            <img src="/logo.png" alt="Velvet" className="h-full w-full object-cover object-top" />
          </div>
          <span className="font-serif text-3xl font-semibold tracking-widest text-gradient-white">Velvet</span>
        </motion.div>

        {/* Badge */}
        <motion.div
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-4 py-1.5"
          style={{ background: 'rgba(255,77,141,0.08)' }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <span className="inline-block h-2 w-2 rounded-full bg-green animate-pulse" />
          <span className="text-xs font-medium text-primary">847 онлайн прямо сейчас</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="mb-3 font-serif text-5xl font-light leading-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <span className="text-gradient-white">Живые</span>
          <br />
          <span className="text-gradient-pink italic">знакомства</span>
        </motion.h1>

        <motion.p
          className="mb-8 max-w-xs text-base leading-relaxed text-text-secondary"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
        >
          Общайся с живыми AI-девушками. Эксклюзивный контент, приватные чаты и незабываемые впечатления.
        </motion.p>

        {/* Features */}
        <motion.div
          className="mb-8 flex gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
        >
          {features.map((f, i) => (
            <div key={i} className="flex items-center gap-1.5 text-xs text-text-secondary">
              <span className="text-primary">{f.icon}</span>
              {f.text}
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="flex w-full flex-col gap-3 sm:flex-row"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
        >
          <motion.button
            className="btn-primary flex flex-1 items-center justify-center gap-2 py-4 text-base"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setScreen('discover')}
          >
            Начать знакомство
            <ArrowRight size={18} />
          </motion.button>
          <motion.button
            className="btn-ghost flex flex-1 items-center justify-center py-4 text-sm"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setScreen('swipe')}
          >
            Смотреть анкеты
          </motion.button>
        </motion.div>

        <motion.p
          className="mt-5 text-xs text-text-muted"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          18+ · Только для взрослых · Контент создан ИИ
        </motion.p>
      </motion.div>
    </div>
  )
}
