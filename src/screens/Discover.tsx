import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Crown, Lock, Search, SlidersHorizontal } from 'lucide-react'
import { useStore } from '../store/useStore'
import OrbBackground from '../components/ui/OrbBackground'

const filters = ['Все', 'Онлайн', 'VIP', 'Новые']

export default function Discover() {
  const [filter, setFilter] = useState('Все')
  const [search, setSearch] = useState('')
  const { openProfileOverlay, setCurrentChat, setScreen, profiles, profileStatus, profileError, token, openAuth } = useStore()
  const spotlight = profiles.slice(0, 6).map((profile, index) => ({
    name: profile.name,
    label: profile.premium ? 'VIP' : profile.online ? 'Онлайн' : index === 0 ? 'Популярна' : 'Новая',
  }))

  const filtered = profiles.filter(profile => {
    if (filter === 'Онлайн' && !profile.online) return false
    if (filter === 'VIP' && !profile.premium) return false
    if (search && !profile.name.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  const requestLogin = () => {
    openAuth('login')
    setScreen('welcome')
  }

  const handleCardClick = (name: string) => {
    if (!token) {
      requestLogin()
      return
    }
    setCurrentChat(name)
    setScreen('chat')
  }

  const handleProfileClick = (name: string) => {
    if (!token) {
      requestLogin()
      return
    }
    openProfileOverlay(name)
  }

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-bg-deep">
      <OrbBackground />

      <div className="relative z-10 mx-auto flex h-full w-full max-w-[860px] flex-col px-5 sm:px-7">
        <div className="flex-shrink-0 pt-6 pb-4">
          <div className="mb-4 flex items-end justify-between">
            <div>
              <h1 className="font-serif text-[30px] font-light leading-none text-gradient-white">Discover</h1>
              <p className="mt-2 text-xs text-text-secondary">{profiles.filter(p => p.online).length} онлайн сейчас</p>
            </div>
            <motion.button
              className="flex h-10 w-10 items-center justify-center rounded-2xl glass-card"
              whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.94 }}
            >
              <SlidersHorizontal size={17} className="text-text-secondary" />
            </motion.button>
          </div>

          <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative w-full sm:max-w-[520px]">
              <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
              <input
                value={search}
                onChange={event => setSearch(event.target.value)}
                placeholder="Поиск..."
                className="h-11 w-full rounded-2xl py-0 pl-10 pr-4 text-sm outline-none transition-all glass-card placeholder:text-text-muted focus:border-primary/30"
                style={{ background: 'rgba(21,18,34,0.62)' }}
              />
            </div>

            <div className="flex gap-2 overflow-x-auto no-scrollbar">
              {filters.map(item => (
                <motion.button
                  key={item}
                  onClick={() => setFilter(item)}
                  className="h-8 flex-shrink-0 rounded-full px-4 text-xs font-semibold transition-all"
                  style={filter === item
                    ? { background: 'linear-gradient(135deg,#FF4D8D,#B94FFF)', color: '#fff', boxShadow: '0 4px 16px rgba(255,77,141,0.3)' }
                    : { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.07)', color: '#9B93B8' }
                  }
                  whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                >
                  {item}
                </motion.button>
              ))}
            </div>
          </div>

          {!token && (
            <button
              onClick={requestLogin}
              className="inline-flex items-center gap-2 rounded-xl border border-primary/15 bg-primary/10 px-3 py-2 text-xs font-semibold text-primary"
            >
              <Lock size={12} />
              Чаты, свайп и покупки откроются после входа
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto pb-6 no-scrollbar">
          <div className="mb-6">
            <div className="mb-3 flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-text-muted">В центре внимания</span>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-1 no-scrollbar">
              {spotlight.map(item => {
                const profile = profiles.find(candidate => candidate.name === item.name)
                if (!profile) return null
                return (
                  <motion.div
                    key={item.name}
                    className="flex flex-shrink-0 cursor-pointer flex-col items-center gap-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleProfileClick(profile.name)}
                  >
                    <div className="relative">
                      <div
                        className="h-14 w-14 overflow-hidden rounded-2xl"
                        style={{
                          backgroundImage: profile.photo ? `url(${profile.photo})` : profile.grad,
                          backgroundSize: 'cover',
                          backgroundPosition: 'center top',
                          boxShadow: profile.online ? '0 0 0 2px #FF4D8D' : '0 0 0 2px rgba(255,255,255,0.1)',
                        }}
                      />
                      {profile.online && (
                        <div className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-bg-deep online-dot" />
                      )}
                      {!token && (
                        <div className="absolute -left-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-bg-card text-primary">
                          <Lock size={11} />
                        </div>
                      )}
                    </div>
                    <div className="text-center">
                      <div className="w-16 truncate text-center text-xs font-medium">{profile.name}</div>
                      <div className="text-[10px] text-primary">{item.label}</div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>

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
                {filtered.map((profile, index) => (
                  <motion.div
                    key={profile.name}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: index * 0.04 }}
                    className="group relative cursor-pointer overflow-hidden rounded-2xl"
                    style={{ aspectRatio: '3/4' }}
                    whileHover={{ scale: 1.02, zIndex: 2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleCardClick(profile.name)}
                  >
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundImage: profile.photo ? `url(${profile.photo})` : profile.grad,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center top',
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                    <motion.div
                      className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{ boxShadow: 'inset 0 0 0 1px rgba(255,77,141,0.3)' }}
                    />

                    <div className="absolute left-3 right-3 top-3 flex justify-between">
                      {profile.online ? (
                        <div className="flex items-center gap-1 rounded-full border border-green/20 bg-black/40 px-2 py-1 text-[10px] font-semibold text-green backdrop-blur-sm">
                          <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-green" />
                          Онлайн
                        </div>
                      ) : <div />}
                      {profile.premium && (
                        <div
                          className="flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-bold text-gold"
                          style={{ background: 'rgba(245,200,66,0.15)', border: '1px solid rgba(245,200,66,0.25)' }}
                        >
                          <Crown size={9} /> VIP
                        </div>
                      )}
                    </div>

                    {!token && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 backdrop-blur-[1px] transition-opacity group-hover:opacity-100">
                        <div className="flex items-center gap-2 rounded-full bg-bg-card/90 px-3 py-2 text-xs font-semibold text-primary">
                          <Lock size={12} />
                          Войти
                        </div>
                      </div>
                    )}

                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <div className="font-sans text-sm font-semibold text-white">
                        {profile.name} <span className="font-normal opacity-70">{profile.age}</span>
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {profile.tags.slice(0, 2).map(tag => (
                          <span key={tag} className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-white/70 backdrop-blur-sm">
                            {tag}
                          </span>
                        ))}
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
