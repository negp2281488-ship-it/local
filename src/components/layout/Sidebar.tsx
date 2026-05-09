import { motion } from 'framer-motion'
import { Compass, Lock, LogOut, MessageCircle, Shuffle, ShoppingBag, Sparkles } from 'lucide-react'
import { useStore, Screen } from '../../store/useStore'

const navItems: { screen: Screen; icon: React.ReactNode; label: string; protected?: boolean }[] = [
  { screen: 'discover', icon: <Compass size={20} />, label: 'Explore' },
  { screen: 'chat', icon: <MessageCircle size={20} />, label: 'Чаты', protected: true },
  { screen: 'swipe', icon: <Shuffle size={20} />, label: 'Свайп', protected: true },
  { screen: 'store', icon: <ShoppingBag size={20} />, label: 'Магазин', protected: true },
  { screen: 'roulette', icon: <Sparkles size={20} />, label: 'Казино', protected: true },
]

export default function Sidebar() {
  const { screen, setScreen, balance, token, logout, openAuth } = useStore()

  const requireLogin = () => {
    openAuth('login')
    setScreen('welcome')
  }

  return (
    <div className="relative z-10 flex h-full w-[68px] flex-shrink-0 flex-col items-center border-r border-white/5 py-5 glass">
      <motion.div
        className="mb-8 flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-2xl"
        style={{ boxShadow: '0 0 20px rgba(185,79,255,0.3)' }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setScreen('welcome')}
      >
        <img src="/logo.png" alt="Velvet" className="h-full w-full object-cover" />
      </motion.div>

      <nav className="flex flex-1 flex-col items-center gap-1">
        {navItems.map(item => {
          const active = screen === item.screen
          const locked = item.protected && !token

          return (
            <motion.button
              key={item.screen}
              onClick={() => (locked ? requireLogin() : setScreen(item.screen))}
              className="group relative flex h-12 w-12 items-center justify-center rounded-2xl transition-colors"
              style={{
                background: active ? 'rgba(255,77,141,0.12)' : 'transparent',
                color: active ? '#FF4D8D' : locked ? '#3F3858' : '#5C5478',
              }}
              whileHover={{ scale: 1.08, color: locked ? '#FF4D8D' : '#EDE9F5' }}
              whileTap={{ scale: 0.92 }}
            >
              {active && (
                <motion.div
                  className="absolute inset-0 rounded-2xl"
                  layoutId="sidebar-active"
                  style={{ background: 'rgba(255,77,141,0.1)', border: '1px solid rgba(255,77,141,0.2)' }}
                  transition={{ type: 'spring', damping: 28, stiffness: 380 }}
                />
              )}
              <span className="relative z-10">{item.icon}</span>
              {locked && (
                <span className="absolute bottom-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-bg-card text-primary">
                  <Lock size={9} />
                </span>
              )}
              <div className="pointer-events-none absolute left-full z-50 ml-2 whitespace-nowrap rounded-xl px-2.5 py-1.5 text-xs font-medium opacity-0 transition-opacity glass-card group-hover:opacity-100">
                {locked ? `${item.label} · вход` : item.label}
              </div>
            </motion.button>
          )
        })}
      </nav>

      <motion.div
        className="flex cursor-pointer flex-col items-center gap-0.5 rounded-2xl px-2 py-2.5"
        style={{ background: 'rgba(245,200,66,0.06)', border: '1px solid rgba(245,200,66,0.12)' }}
        whileHover={{ scale: 1.05 }}
        onClick={() => (token ? setScreen('store') : requireLogin())}
      >
        <span className="text-base">🪙</span>
        <span className="text-[10px] font-bold text-gold">{balance}</span>
      </motion.div>

      {token && (
        <motion.button
          className="group relative mt-2 flex h-10 w-10 items-center justify-center rounded-2xl text-text-muted transition-colors"
          style={{ background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.06)' }}
          whileHover={{ scale: 1.06, color: '#EDE9F5' }}
          whileTap={{ scale: 0.94 }}
          onClick={logout}
        >
          <LogOut size={16} />
          <div className="pointer-events-none absolute left-full z-50 ml-2 whitespace-nowrap rounded-xl px-2.5 py-1.5 text-xs font-medium opacity-0 transition-opacity glass-card group-hover:opacity-100">
            Выйти
          </div>
        </motion.button>
      )}
    </div>
  )
}
