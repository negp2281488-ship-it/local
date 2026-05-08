import { useState, useCallback } from 'react'
import { motion, useMotionValue, useTransform, animate, AnimatePresence } from 'framer-motion'
import { X, Heart, Star } from 'lucide-react'
import toast from 'react-hot-toast'
import { Profile } from '../data'
import { useStore } from '../store/useStore'

const toastStyle = {
  background: '#151222', color: '#EDE9F5',
  border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', fontSize: '14px',
}

type CardProfile = Profile & { key: number }

export default function Swipe() {
  const { openProfileOverlay, likeProfile, profiles } = useStore()
  const [deck, setDeck] = useState<CardProfile[]>(
    [...profiles].reverse().map((p, i) => ({ ...p, key: i }))
  )

  const removeTop = useCallback((dir: 'left' | 'right') => {
    setDeck(prev => {
      if (prev.length === 0) return prev
      const top = prev[prev.length - 1]
      if (dir === 'right') {
        likeProfile(top.name)
        toast.success(`Лайк ${top.name}! 💕`, { style: toastStyle })
      } else {
        toast('Пропущено', { style: { ...toastStyle, opacity: '0.7' } })
      }
      return prev.slice(0, -1)
    })
  }, [likeProfile])

  const reset = () => {
    setDeck([...profiles].reverse().map((p, i) => ({ ...p, key: i + 1000 })))
  }

  const top = deck[deck.length - 1]
  const second = deck[deck.length - 2]
  const third = deck[deck.length - 3]

  return (
    <div className="relative flex h-full overflow-hidden bg-bg-deep">
      {/* Orbs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-80 w-80 rounded-full opacity-[0.06]"
          style={{ background: '#FF4D8D', filter: 'blur(100px)' }} />
      </div>

      {/* Left info panel */}
      <div className="hidden lg:flex w-64 flex-shrink-0 flex-col border-r border-white/5 glass p-5 gap-4">
        <div>
          <h2 className="font-serif text-2xl font-light text-gradient-white">Свайп</h2>
          <p className="text-xs text-text-muted mt-1">← Пропустить · → Лайк</p>
        </div>

        <AnimatePresence mode="wait">
          {top && (
            <motion.div key={top.key}
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
              className="rounded-2xl overflow-hidden glass-card flex-1">
              <div className="h-36 relative"
                style={{ backgroundImage: `url(${top.photo})`, backgroundSize: 'cover', backgroundPosition: 'center top' }}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-3 left-3">
                  <div className="font-semibold text-white text-sm">{top.name}, {top.age}</div>
                  <div className="text-xs text-white/60">{top.city}</div>
                </div>
              </div>
              <div className="p-3 space-y-2">
                <p className="text-xs text-text-secondary line-clamp-3">{top.bio}</p>
                <div className="flex flex-wrap gap-1">
                  {top.tags.map(t => <span key={t} className="tag-pill text-[10px]">{t}</span>)}
                </div>
                <button
                  className="w-full rounded-xl py-2 text-xs font-semibold text-primary transition-all hover:opacity-80"
                  style={{ background: 'rgba(255,77,141,0.08)', border: '1px solid rgba(255,77,141,0.15)' }}
                  onClick={() => openProfileOverlay(top.name)}
                >
                  Смотреть профиль
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="text-xs text-text-muted mt-auto">{deck.length} из {profiles.length} анкет</div>
      </div>

      {/* Card stack area */}
      <div className="flex flex-1 flex-col items-center justify-center gap-5 px-4">
        {/* Stack */}
        <div className="relative" style={{ width: 300, height: 440 }}>
          {/* Empty state */}
          {deck.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl glass-card gap-4 text-center px-8"
            >
              <div className="text-5xl">✨</div>
              <div className="font-serif text-xl text-gradient-white">Все просмотрено!</div>
              <p className="text-sm text-text-secondary">Ты посмотрел все анкеты</p>
              <button className="btn-primary text-sm px-6 py-2.5" onClick={reset}>Начать сначала</button>
            </motion.div>
          )}

          {/* Third card (bottom of stack) */}
          {third && (
            <div className="absolute inset-0 rounded-3xl overflow-hidden"
              style={{
                transform: 'scale(0.88) translateY(16px)',
                opacity: 0.4,
                backgroundImage: `url(${third.photo})`,
                backgroundSize: 'cover', backgroundPosition: 'center top',
                zIndex: 1,
              }} />
          )}

          {/* Second card */}
          {second && (
            <div className="absolute inset-0 rounded-3xl overflow-hidden"
              style={{
                transform: 'scale(0.94) translateY(8px)',
                opacity: 0.65,
                backgroundImage: `url(${second.photo})`,
                backgroundSize: 'cover', backgroundPosition: 'center top',
                zIndex: 2,
              }}>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            </div>
          )}

          {/* Top card */}
          {top && (
            <div className="absolute inset-0" style={{ zIndex: 10 }}>
              <SwipeCard
                key={top.key}
                profile={top}
                onSwipe={removeTop}
                onProfile={() => openProfileOverlay(top.name)}
              />
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-5 z-20">
          <motion.button
            className="flex h-14 w-14 items-center justify-center rounded-2xl glass-card"
            style={{ border: '1px solid rgba(255,255,255,0.08)' }}
            whileHover={{ scale: 1.1, borderColor: 'rgba(255,77,141,0.3)' }}
            whileTap={{ scale: 0.9 }}
            onClick={() => removeTop('left')}
            disabled={deck.length === 0}
          >
            <X size={22} className="text-text-secondary" />
          </motion.button>

          <motion.button
            className="flex h-16 w-16 items-center justify-center rounded-2xl"
            style={{ background: 'linear-gradient(135deg,#FF4D8D,#B94FFF)', boxShadow: '0 8px 28px rgba(255,77,141,0.4)' }}
            whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            onClick={() => removeTop('right')}
            disabled={deck.length === 0}
          >
            <Heart size={26} className="text-white" fill="white" />
          </motion.button>

          <motion.button
            className="flex h-14 w-14 items-center justify-center rounded-2xl glass-card"
            style={{ border: '1px solid rgba(245,200,66,0.15)' }}
            whileHover={{ scale: 1.1, borderColor: 'rgba(245,200,66,0.4)' }}
            whileTap={{ scale: 0.9 }}
            onClick={() => top && openProfileOverlay(top.name)}
            disabled={deck.length === 0}
          >
            <Star size={20} className="text-gold" />
          </motion.button>
        </div>

        <p className="text-xs text-text-muted">Свайп влево — пропустить · вправо — лайк</p>
      </div>
    </div>
  )
}

/* ── SwipeCard ── */
function SwipeCard({
  profile: p,
  onSwipe,
  onProfile,
}: {
  profile: CardProfile
  onSwipe: (dir: 'left' | 'right') => void
  onProfile: () => void
}) {
  const x = useMotionValue(0)
  const rotate = useTransform(x, [-160, 0, 160], [-14, 0, 14])
  const likeOpacity = useTransform(x, [30, 100], [0, 1])
  const nopeOpacity = useTransform(x, [-100, -30], [1, 0])
  const bgScale = useTransform(x, [-200, 0, 200], [0.95, 1, 0.95])

  return (
    <motion.div
      className="w-full h-full rounded-3xl overflow-hidden cursor-grab active:cursor-grabbing select-none"
      style={{ x, rotate }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.7}
      onDragEnd={(_, info) => {
        if (info.offset.x > 110) {
          animate(x, 600, { duration: 0.3 })
          setTimeout(() => onSwipe('right'), 250)
        } else if (info.offset.x < -110) {
          animate(x, -600, { duration: 0.3 })
          setTimeout(() => onSwipe('left'), 250)
        } else {
          animate(x, 0, { type: 'spring', stiffness: 500, damping: 30 })
        }
      }}
    >
      {/* Photo */}
      <motion.div
        className="absolute inset-0"
        style={{
          scale: bgScale,
          backgroundImage: `url(${p.photo})`,
          backgroundSize: 'cover', backgroundPosition: 'center top',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

      {/* LIKE label */}
      <motion.div
        className="absolute top-7 left-5 rotate-[-18deg] rounded-xl border-[3px] border-green px-3 py-1 pointer-events-none"
        style={{ opacity: likeOpacity }}
      >
        <span className="text-base font-black text-green tracking-wider">LIKE</span>
      </motion.div>

      {/* NOPE label */}
      <motion.div
        className="absolute top-7 right-5 rotate-[18deg] rounded-xl border-[3px] border-primary px-3 py-1 pointer-events-none"
        style={{ opacity: nopeOpacity }}
      >
        <span className="text-base font-black text-primary tracking-wider">NOPE</span>
      </motion.div>

      {/* Info */}
      <div className="absolute bottom-0 left-0 right-0 p-5 pointer-events-none">
        {p.premium && (
          <div className="mb-2 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold text-gold"
            style={{ background: 'rgba(245,200,66,0.15)', border: '1px solid rgba(245,200,66,0.3)' }}>
            ★ VIP
          </div>
        )}
        {p.online && (
          <div className="mb-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-green">
            <span className="h-1.5 w-1.5 rounded-full bg-green animate-pulse inline-block" /> Онлайн
          </div>
        )}
        <div className="font-serif text-3xl font-semibold text-white">
          {p.name} <span className="text-2xl font-light opacity-60">{p.age}</span>
        </div>
        <div className="text-sm text-white/55 mt-0.5">{p.city}</div>
        <p className="mt-2 text-sm text-white/65 line-clamp-2">{p.bio}</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {p.tags.map(t => (
            <span key={t} className="rounded-full bg-white/10 backdrop-blur-sm px-2.5 py-1 text-[11px] text-white/70">{t}</span>
          ))}
        </div>
      </div>

      {/* Profile button — pointer-events-auto */}
      <div className="absolute bottom-5 right-5">
        <motion.button
          className="rounded-xl px-3 py-2 text-xs font-semibold text-white pointer-events-auto"
          style={{ background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(10px)' }}
          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          onPointerDown={e => e.stopPropagation()}
          onClick={e => { e.stopPropagation(); onProfile() }}
        >
          Профиль
        </motion.button>
      </div>
    </motion.div>
  )
}
