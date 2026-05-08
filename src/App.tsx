import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import { useStore } from './store/useStore'
import Sidebar from './components/layout/Sidebar'
import ProfileOverlay from './components/ui/ProfileOverlay'
import Welcome from './screens/Welcome'
import Discover from './screens/Discover'
import Chat from './screens/Chat'
import Swipe from './screens/Swipe'
import Store from './screens/Store'
import Roulette from './screens/Roulette'

const screens = {
  welcome:  Welcome,
  discover: Discover,
  chat:     Chat,
  swipe:    Swipe,
  store:    Store,
  roulette: Roulette,
}

export default function App() {
  const screen = useStore(s => s.screen)
  const initializeAuth = useStore(s => s.initializeAuth)
  const CurrentScreen = screens[screen]

  useEffect(() => {
    void initializeAuth()
  }, [initializeAuth])

  return (
    <div className="flex h-full w-full overflow-hidden bg-bg-deep">
      <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
      <ProfileOverlay />

      {/* Sidebar (hidden on welcome) */}
      <AnimatePresence>
        {screen !== 'welcome' && (
          <motion.div
            initial={{ x: -80, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -80, opacity: 0 }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="h-full"
          >
            <Sidebar />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="relative flex-1 min-w-0 h-full overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={screen}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 0.98, filter: 'blur(4px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 1.01, filter: 'blur(4px)' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <CurrentScreen />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
