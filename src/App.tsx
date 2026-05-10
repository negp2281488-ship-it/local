import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import { useStore } from './store/useStore'
import BottomNav from './components/layout/BottomNav'
import Header from './components/layout/Header'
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
  const token = useStore(s => s.token)
  const initializeAuth = useStore(s => s.initializeAuth)
  const CurrentScreen = screens[screen]

  const isAuthenticated = !!token
  const showNavigation = isAuthenticated && screen !== 'welcome'

  useEffect(() => {
    void initializeAuth()
  }, [initializeAuth])

  return (
    <div className="flex flex-col h-full w-full overflow-hidden bg-bg-cream">
      <Toaster 
        position="top-center" 
        toastOptions={{ 
          duration: 3000,
          style: {
            background: '#FFFFFF',
            color: '#2D2A26',
            borderRadius: '16px',
            boxShadow: '0 4px 24px rgba(45, 42, 38, 0.1)',
            border: '1px solid rgba(0, 0, 0, 0.04)',
          },
        }} 
      />
      <ProfileOverlay />

      {/* Header for authenticated users */}
      {showNavigation && <Header />}

      {/* Main content */}
      <main className={`relative flex-1 min-h-0 overflow-hidden ${showNavigation ? 'pb-20' : ''}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={screen}
            className="absolute inset-0 overflow-y-auto overflow-x-hidden"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <CurrentScreen />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation for authenticated users */}
      {showNavigation && <BottomNav />}
    </div>
  )
}
