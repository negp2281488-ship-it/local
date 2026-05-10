import { motion } from 'framer-motion'
import { Home, Search, MessageCircle, Heart, User } from 'lucide-react'
import { useStore, type Screen } from '../../store/useStore'

const navItems: { screen: Screen; icon: typeof Home; label: string }[] = [
  { screen: 'discover', icon: Home, label: 'Главная' },
  { screen: 'swipe', icon: Search, label: 'Поиск' },
  { screen: 'chat', icon: MessageCircle, label: 'Сообщения' },
  { screen: 'store', icon: Heart, label: 'Избранное' },
  { screen: 'roulette', icon: User, label: 'Профиль' },
]

export default function BottomNav() {
  const screen = useStore(s => s.screen)
  const setScreen = useStore(s => s.setScreen)
  const conversations = useStore(s => s.conversations)
  
  const unreadCount = conversations.reduce((sum, c) => sum + c.unread, 0)

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass-strong pb-safe">
      <div className="flex items-center justify-around h-16 px-4 max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = screen === item.screen
          const Icon = item.icon
          const showBadge = item.screen === 'chat' && unreadCount > 0

          return (
            <button
              key={item.screen}
              onClick={() => setScreen(item.screen)}
              className="relative flex flex-col items-center justify-center w-16 h-full transition-all duration-200"
            >
              <div className="relative">
                <motion.div
                  animate={{ 
                    scale: isActive ? 1 : 0.95,
                    y: isActive ? -2 : 0 
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <Icon
                    size={24}
                    strokeWidth={isActive ? 2.2 : 1.8}
                    className={`transition-colors duration-200 ${
                      isActive 
                        ? 'text-primary' 
                        : 'text-text-muted'
                    }`}
                  />
                </motion.div>
                
                {showBadge && (
                  <span className="absolute -top-1 -right-1.5 min-w-[18px] h-[18px] flex items-center justify-center rounded-full bg-primary text-white text-[10px] font-semibold px-1">
                    {unreadCount > 99 ? '99+' : unreadCount}
                  </span>
                )}
              </div>

              <span className={`text-[10px] mt-1 font-medium transition-colors duration-200 ${
                isActive ? 'text-primary' : 'text-text-muted'
              }`}>
                {item.label}
              </span>

              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute -top-0.5 w-6 h-0.5 rounded-full bg-primary"
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                />
              )}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
