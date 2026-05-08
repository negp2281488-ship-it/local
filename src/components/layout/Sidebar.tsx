import { motion } from 'framer-motion'
import { Compass, LogOut, MessageCircle, Shuffle, ShoppingBag, Sparkles } from 'lucide-react'
import { useStore, Screen } from '../../store/useStore'

const navItems: { screen: Screen; icon: React.ReactNode; label: string }[] = [
  { screen: 'discover',  icon: <Compass size={20} />,      label: 'Explore' },
  { screen: 'chat',      icon: <MessageCircle size={20} />, label: 'Чаты' },
  { screen: 'swipe',     icon: <Shuffle size={20} />,       label: 'Свайп' },
  { screen: 'store',     icon: <ShoppingBag size={20} />,   label: 'Магазин' },
  { screen: 'roulette',  icon: <Sparkles size={20} />,      label: 'Казино' },
]

export default function Sidebar() {
  const { screen, setScreen, balance, token, logout } = useStore()

  return (
    <div className="relative z-10 flex h-full w-[68px] flex-shrink-0 flex-col items-center py-5 glass border-r border-white/5">
      {/* Logo */}
      <motion.div
        className="mb-8 flex h-10 w-10 items-center justify-center rounded-2xl overflow-hidden cursor-pointer"
        style={{ boxShadow: '0 0 20px rgba(185,79,255,0.3)' }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setScreen('welcome')}
      >
        <img src="/logo.png" alt="Velvet" className="w-full h-full object-cover" />
      </motion.div>

      {/* Nav */}
      <nav className="flex flex-1 flex-col items-center gap-1">
        {navItems.map(item => {
          const active = screen === item.screen
          return (
            <motion.button
              key={item.screen}
              onClick={() => setScreen(item.screen)}
              className="group relative flex h-12 w-12 items-center justify-center rounded-2xl transition-colors"
              style={{
                background: active ? 'rgba(255,77,141,0.12)' : 'transparent',
                color: active ? '#FF4D8D' : '#5C5478',
              }}
              whileHover={{ scale: 1.08, color: '#EDE9F5' }}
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

              {/* Tooltip */}
              <div className="pointer-events-none absolute left-full ml-2 z-50 whitespace-nowrap rounded-xl px-2.5 py-1.5 text-xs font-medium glass-card opacity-0 group-hover:opacity-100 transition-opacity">
                {item.label}
              </div>
            </motion.button>
          )
        })}
      </nav>

      {/* Balance */}
      <motion.div
        className="flex flex-col items-center gap-0.5 rounded-2xl px-2 py-2.5 cursor-pointer"
        style={{ background: 'rgba(245,200,66,0.06)', border: '1px solid rgba(245,200,66,0.12)' }}
        whileHover={{ scale: 1.05 }}
        onClick={() => setScreen('store')}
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
          <div className="pointer-events-none absolute left-full ml-2 z-50 whitespace-nowrap rounded-xl px-2.5 py-1.5 text-xs font-medium glass-card opacity-0 group-hover:opacity-100 transition-opacity">
            Выйти
          </div>
        </motion.button>
      )}
    </div>
  )
}
