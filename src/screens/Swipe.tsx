import { useState, useCallback } from 'react'
import { motion, useMotionValue, useTransform, animate, AnimatePresence } from 'framer-motion'
import { X, Heart, Star, RefreshCw, MapPin, Crown } from 'lucide-react'
import toast from 'react-hot-toast'
import { Profile } from '../data'
import { useStore } from '../store/useStore'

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
        toast.success(`Лайк ${top.name}!`, {
          icon: '💕',
          style: {
            background: '#FFFFFF',
            color: '#2D2A26',
            borderRadius: '16px',
            boxShadow: '0 4px 24px rgba(45, 42, 38, 0.1)',
          },
        })
      } else {
        toast('Пропущено', {
          style: {
            background: '#F5F1EA',
            color: '#6B6560',
            borderRadius: '16px',
          },
        })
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
    <div className="min-h-full bg-bg-cream flex flex-col">
      {/* Header */}
      <div className="flex-shrink-0 px-4 pt-4 pb-2">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-serif text-2xl font-medium text-text-primary">Поиск</h1>
            <p className="text-xs text-text-muted">{deck.length} анкет осталось</p>
          </div>
          <button 
            onClick={reset}
            className="w-10 h-10 rounded-xl bg-bg-surface border border-black/5 flex items-center justify-center hover:border-primary/30 transition-colors"
          >
            <RefreshCw size={18} className="text-text-secondary" />
          </button>
        </div>
      </div>

      {/* Card stack area */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-6">
        {/* Stack */}
        <div className="relative w-full max-w-[320px]" style={{ aspectRatio: '3/4' }}>
          {/* Empty state */}
          {deck.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }} 
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl card-premium gap-4 text-center px-8"
            >
              <div className="w-20 h-20 rounded-full bg-bg-elevated flex items-center justify-center">
                <Heart size={32} className="text-primary" />
              </div>
              <div className="font-serif text-xl text-text-primary">Все просмотрено!</div>
              <p className="text-sm text-text-secondary">Вы посмотрели все анкеты</p>
              <button className="btn-primary text-sm px-6 py-3" onClick={reset}>
                Начать сначала
              </button>
            </motion.div>
          )}

          {/* Third card (bottom of stack) */}
          {third && (
            <div 
              className="absolute inset-0 rounded-3xl overflow-hidden shadow-soft"
              style={{
                transform: 'scale(0.88) translateY(24px)',
                opacity: 0.4,
                backgroundImage: `url(${third.photo})`,
                backgroundSize: 'cover', 
                backgroundPosition: 'center top',
                zIndex: 1,
              }} 
            />
          )}

          {/* Second card */}
          {second && (
            <div 
              className="absolute inset-0 rounded-3xl overflow-hidden shadow-soft-md"
              style={{
                transform: 'scale(0.94) translateY(12px)',
                opacity: 0.7,
                backgroundImage: `url(${second.photo})`,
                backgroundSize: 'cover', 
                backgroundPosition: 'center top',
                zIndex: 2,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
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

        {/* Action Buttons */}
        <div className="flex items-center gap-4 mt-6 z-20">
          <motion.button
            className="flex h-14 w-14 items-center justify-center rounded-full bg-bg-surface shadow-soft border border-black/5"
            whileHover={{ scale: 1.08, boxShadow: '0 8px 32px rgba(45, 42, 38, 0.12)' }}
            whileTap={{ scale: 0.92 }}
            onClick={() => removeTop('left')}
            disabled={deck.length === 0}
          >
            <X size={24} className="text-text-secondary" />
          </motion.button>

          <motion.button
            className="flex h-16 w-16 items-center justify-center rounded-full shadow-glow-gold"
            style={{ 
              background: 'linear-gradient(135deg, #D4956A, #C9A86C)',
            }}
            whileHover={{ scale: 1.08 }} 
            whileTap={{ scale: 0.92 }}
            onClick={() => removeTop('right')}
            disabled={deck.length === 0}
          >
            <Heart size={28} className="text-white" fill="white" />
          </motion.button>

          <motion.button
            className="flex h-14 w-14 items-center justify-center rounded-full bg-bg-surface shadow-soft border border-gold/20"
            whileHover={{ scale: 1.08, borderColor: '#C9A86C' }}
            whileTap={{ scale: 0.92 }}
            onClick={() => top && openProfileOverlay(top.name)}
            disabled={deck.length === 0}
          >
            <Star size={22} className="text-gold" />
          </motion.button>
        </div>

        <p className="text-xs text-text-muted mt-4">
          Свайп влево - пропустить, вправо - лайк
        </p>
      </div>
    </div>
  )
}

/* SwipeCard Component */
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
  const rotate = useTransform(x, [-160, 0, 160], [-12, 0, 12])
  const likeOpacity = useTransform(x, [30, 100], [0, 1])
  const nopeOpacity = useTransform(x, [-100, -30], [1, 0])
  const bgScale = useTransform(x, [-200, 0, 200], [0.96, 1, 0.96])

  return (
    <motion.div
      className="w-full h-full rounded-3xl overflow-hidden cursor-grab active:cursor-grabbing select-none shadow-soft-lg"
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
          backgroundSize: 'cover', 
          backgroundPosition: 'center top',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      {/* LIKE label */}
      <motion.div
        className="absolute top-6 left-4 rotate-[-16deg] rounded-xl border-[3px] border-online px-4 py-1.5 pointer-events-none"
        style={{ opacity: likeOpacity }}
      >
        <span className="text-lg font-black text-online tracking-wider">LIKE</span>
      </motion.div>

      {/* NOPE label */}
      <motion.div
        className="absolute top-6 right-4 rotate-[16deg] rounded-xl border-[3px] border-red-400 px-4 py-1.5 pointer-events-none"
        style={{ opacity: nopeOpacity }}
      >
        <span className="text-lg font-black text-red-400 tracking-wider">NOPE</span>
      </motion.div>

      {/* Badges */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
        {p.online && (
          <div className="flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-md px-3 py-1.5 text-xs font-medium text-white">
            <span className="h-2 w-2 rounded-full bg-online animate-pulse" />
            Онлайн
          </div>
        )}
        {p.premium && (
          <div className="flex items-center gap-1 rounded-full bg-gold/20 backdrop-blur-md px-3 py-1.5 text-xs font-bold text-gold ml-auto">
            <Crown size={12} />
            VIP
          </div>
        )}
      </div>

      {/* Profile Info */}
      <div className="absolute bottom-0 left-0 right-0 p-5 pointer-events-none">
        <div className="font-serif text-3xl font-semibold text-white mb-1">
          {p.name}, <span className="font-light opacity-70">{p.age}</span>
        </div>
        
        <div className="flex items-center gap-1 text-sm text-white/70 mb-3">
          <MapPin size={14} />
          {p.city}
        </div>
        
        <p className="text-sm text-white/80 line-clamp-2 mb-3">{p.bio}</p>
        
        <div className="flex flex-wrap gap-2">
          {p.tags.map(t => (
            <span 
              key={t} 
              className="rounded-full bg-white/15 backdrop-blur-sm px-3 py-1 text-xs text-white/90"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Profile button */}
      <div className="absolute bottom-5 right-5">
        <motion.button
          className="rounded-xl px-4 py-2 text-sm font-medium text-white pointer-events-auto"
          style={{ 
            background: 'rgba(255,255,255,0.15)', 
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.2)',
          }}
          whileHover={{ scale: 1.05, background: 'rgba(255,255,255,0.25)' }} 
          whileTap={{ scale: 0.95 }}
          onPointerDown={e => e.stopPropagation()}
          onClick={e => { e.stopPropagation(); onProfile() }}
        >
          Профиль
        </motion.button>
      </div>
    </motion.div>
  )
}
