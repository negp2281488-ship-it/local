import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Crown, SlidersHorizontal } from 'lucide-react'
import { useStore } from '../store/useStore'
import OrbBackground from '../components/ui/OrbBackground'

const filters = ['Все', 'Онлайн', 'VIP', 'Новые']

export default function Discover() {
  const [filter, setFilter] = useState('Все')
  const [search, setSearch] = useState('')
  const { openProfileOverlay, setCurrentChat, setScreen, profiles, profileStatus, profileError } = useStore()
  const spotlight = profiles.slice(0, 6).map((profile, index) => ({
    name: profile.name,
    label: profile.premium ? 'VIP' : profile.online ? 'Онлайн' : index === 0 ? 'Популярна' : 'Новая',
  }))

  const filtered = profiles.filter(p => {
    if (filter === 'Онлайн' && !p.online) return false
    if (filter === 'VIP' && !p.premium) return false
    if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  const handleCardClick = (name: string) => {
    setCurrentChat(name)
    setScreen('chat')
  }

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-bg-deep">
      <OrbBackground />

      <div className="relative z-10 flex h-full flex-col">
        {/* Header */}
        <div className="flex-shrink-0 px-6 pt-6 pb-4">
          <div className="flex items-end justify-between mb-5">
            <div>
              <h1 className="font-serif text-3xl font-light text-gradient-white">Discover</h1>
              <p className="mt-1 text-sm text-text-secondary">{profiles.filter(p => p.online).length} онлайн сейчас</p>
            </div>
            <motion.button
              className="flex h-10 w-10 items-center justify-center rounded-2xl glass-card"
              whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.94 }}
            >
              <SlidersHorizontal size={17} className="text-text-secondary" />
            </motion.button>
          </div>

          {/* Search */}
          <div className="relative mb-4">
            <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Поиск..."
              className="w-full rounded-2xl pl-10 pr-4 py-3 text-sm outline-none transition-all glass-card placeholder:text-text-muted focus:border-primary/30"
              style={{ background: 'rgba(21,18,34,0.6)' }}
            />
          </div>

          {/* Filters */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {filters.map(f => (
              <motion.button
                key={f}
                onClick={() => setFilter(f)}
                className="flex-shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-all"
                style={filter === f
                  ? { background: 'linear-gradient(135deg,#FF4D8D,#B94FFF)', color: '#fff', boxShadow: '0 4px 16px rgba(255,77,141,0.3)' }
                  : { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.07)', color: '#9B93B8' }
                }
                whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
              >
                {f}
              </motion.button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar px-6 pb-6 space-y-6">
          {/* Spotlight row */}
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-text-muted">В центре внимания</span>
            </div>
            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
              {spotlight.map(s => {
                const p = profiles.find(x => x.name === s.name)
                if (!p) return null
                return (
                  <motion.div
                    key={s.name}
                    className="flex-shrink-0 flex flex-col items-center gap-2 cursor-pointer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => openProfileOverlay(p.name)}
                  >
                    <div className="relative">
                      <div className="h-16 w-16 rounded-2xl overflow-hidden"
                        style={{
                          backgroundImage: p.photo ? `url(${p.photo})` : p.grad,
                          backgroundSize: 'cover', backgroundPosition: 'center top',
                          boxShadow: p.online ? '0 0 0 2px #FF4D8D' : '0 0 0 2px rgba(255,255,255,0.1)',
                        }}>
                        {p.photo && (
                          <div style={{ backgroundImage: `url(${p.photo})`, backgroundSize: 'cover', backgroundPosition: 'center top', width: '100%', height: '100%' }} />
                        )}
                      </div>
                      {p.online && (
                        <div className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-bg-deep online-dot" />
                      )}
                    </div>
                    <div className="text-center">
                      <div className="text-xs font-medium truncate w-16 text-center">{p.name}</div>
                      <div className="text-[10px] text-primary">{s.label}</div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* Profile grid */}
          <div>
            <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-text-muted">Все анкеты</div>
            {profileStatus === 'loading' && (
              <div className="mb-3 rounded-2xl px-4 py-3 text-sm text-text-secondary glass-card">
                Загружаем анкеты из API...
              </div>
            )}
            {profileError && (
              <div className="mb-3 rounded-2xl px-4 py-3 text-sm text-primary glass-card">
                {profileError}
              </div>
            )}
            <motion.div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4" layout>
              <AnimatePresence mode="popLayout">
                {filtered.map((p, i) => (
                  <motion.div
                    key={p.name}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: i * 0.04 }}
                    className="relative overflow-hidden rounded-3xl cursor-pointer group"
                    style={{ aspectRatio: '3/4' }}
                    whileHover={{ scale: 1.02, zIndex: 2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleCardClick(p.name)}
                  >
                    {/* BG */}
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundImage: p.photo ? `url(${p.photo})` : p.grad,
                        backgroundSize: 'cover', backgroundPosition: 'center top',
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                    {/* Hover glow */}
                    <motion.div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ boxShadow: 'inset 0 0 0 1px rgba(255,77,141,0.3)' }}
                    />

                    {/* Top badges */}
                    <div className="absolute top-3 left-3 right-3 flex justify-between">
                      {p.online ? (
                        <div className="flex items-center gap-1 rounded-full bg-black/40 backdrop-blur-sm px-2 py-1 text-[10px] font-semibold text-green border border-green/20">
                          <span className="inline-block h-1.5 w-1.5 rounded-full bg-green animate-pulse" />
                          Онлайн
                        </div>
                      ) : <div />}
                      {p.premium && (
                        <div className="flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-bold text-gold"
                          style={{ background: 'rgba(245,200,66,0.15)', border: '1px solid rgba(245,200,66,0.25)' }}>
                          <Crown size={9} /> VIP
                        </div>
                      )}
                    </div>

                    {/* Bottom info */}
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <div className="font-sans font-semibold text-sm text-white">
                        {p.name} <span className="font-normal opacity-70">{p.age}</span>
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {p.tags.slice(0, 2).map(t => (
                          <span key={t} className="rounded-full bg-white/10 backdrop-blur-sm px-2 py-0.5 text-[10px] text-white/70">
                            {t}
                          </span>
                        ))}
                        {p.packs.length > 0 && (
                          <span className="rounded-full px-2 py-0.5 text-[10px] font-semibold text-primary"
                            style={{ background: 'rgba(255,77,141,0.15)' }}>
                            📦 {p.packs.length}
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
