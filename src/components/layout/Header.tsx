import { motion } from 'framer-motion'
import { Bell, Search, Wallet, Settings, LogOut } from 'lucide-react'
import { useState } from 'react'
import { useStore } from '../../store/useStore'

export default function Header() {
  const user = useStore(s => s.user)
  const balance = useStore(s => s.balance)
  const logout = useStore(s => s.logout)
  const setScreen = useStore(s => s.setScreen)
  const [showMenu, setShowMenu] = useState(false)

  const firstName = user?.first_name || 'Пользователь'

  return (
    <header className="sticky top-0 z-40 glass-strong pt-safe">
      <div className="flex items-center justify-between h-14 px-4 max-w-lg mx-auto">
        {/* Left: User greeting */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowMenu(!showMenu)}
            className="relative"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-gold flex items-center justify-center text-white font-semibold text-sm">
              {firstName.charAt(0).toUpperCase()}
            </div>
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-online border-2 border-white rounded-full" />
          </button>
          <div className="flex flex-col">
            <span className="text-xs text-text-muted">Привет,</span>
            <span className="text-sm font-semibold text-text-primary leading-tight">{firstName}</span>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          {/* Balance */}
          <button 
            onClick={() => setScreen('store')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-bg-elevated border border-black/5 transition-all hover:border-primary/30"
          >
            <Wallet size={16} className="text-primary" />
            <span className="text-sm font-semibold text-text-primary">{balance.toLocaleString()}</span>
          </button>

          {/* Notifications */}
          <button className="relative w-10 h-10 flex items-center justify-center rounded-full bg-bg-elevated border border-black/5 transition-all hover:border-primary/30">
            <Bell size={20} className="text-text-secondary" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
          </button>

          {/* Search */}
          <button 
            onClick={() => setScreen('discover')}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-bg-elevated border border-black/5 transition-all hover:border-primary/30"
          >
            <Search size={20} className="text-text-secondary" />
          </button>
        </div>
      </div>

      {/* Dropdown menu */}
      {showMenu && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40"
            onClick={() => setShowMenu(false)}
          />
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute left-4 top-full mt-2 w-48 py-2 rounded-2xl bg-bg-surface shadow-soft-lg border border-black/5 z-50"
          >
            <div className="px-4 py-2 border-b border-black/5">
              <p className="text-sm font-medium text-text-primary">{firstName}</p>
              <p className="text-xs text-text-muted truncate">{user?.email}</p>
            </div>
            
            <button 
              onClick={() => {
                setShowMenu(false)
                setScreen('store')
              }}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-text-secondary hover:bg-bg-elevated transition-colors"
            >
              <Settings size={18} />
              <span>Настройки</span>
            </button>
            
            <button 
              onClick={() => {
                setShowMenu(false)
                logout()
              }}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
            >
              <LogOut size={18} />
              <span>Выйти</span>
            </button>
          </motion.div>
        </>
      )}
    </header>
  )
}
