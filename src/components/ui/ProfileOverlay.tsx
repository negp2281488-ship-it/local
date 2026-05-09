import { motion, AnimatePresence } from 'framer-motion'
import { X, MessageCircle, Crown, Image, Video, Lock } from 'lucide-react'
import toast from 'react-hot-toast'
import { useStore } from '../../store/useStore'

const toastStyle = {
  background: '#0F0D1C', color: '#EDE9F5',
  border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', fontSize: '13px',
}

export default function ProfileOverlay() {
  const { profileOverlay, closeProfileOverlay, buyPack, purchasedPacks, balance, setScreen, setCurrentChat, profiles, token, openAuth } = useStore()
  const profile = profiles.find(p => p.name === profileOverlay)

  const handleChat = () => {
    if (!profile) return
    if (!token) {
      closeProfileOverlay()
      openAuth('login')
      setScreen('welcome')
      return
    }
    setCurrentChat(profile.name)
    setScreen('chat')
    closeProfileOverlay()
  }

  const handleBuyPack = (packId: number, price: number) => {
    if (!profile) return
    if (!token) {
      closeProfileOverlay()
      openAuth('login')
      setScreen('welcome')
      return
    }
    if (balance < price) { toast.error('Недостаточно монет 🪙', { style: toastStyle }); return }
    const ok = buyPack(profile.name, packId, price)
    if (ok) toast.success('Пак куплен!', { style: toastStyle })
  }

  return (
    <AnimatePresence>
      {profile && (
        <>
          {/* backdrop */}
          <motion.div
            className="fixed inset-0 z-40"
            style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)' }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={closeProfileOverlay}
          />

          {/* modal */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-6 pointer-events-none"
          >
            <motion.div
              className="pointer-events-auto relative flex overflow-hidden rounded-3xl"
              style={{
                width: '100%', maxWidth: 680,
                maxHeight: 'calc(100vh - 48px)',
                background: 'rgba(12,10,22,0.96)',
                border: '1px solid rgba(255,255,255,0.08)',
                boxShadow: '0 32px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.04)',
              }}
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ type: 'spring', damping: 26, stiffness: 320 }}
            >
              {/* ── left: photo panel ── */}
              <div className="relative w-52 flex-shrink-0">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: profile.photo ? `url(${profile.photo})` : profile.grad,
                    backgroundSize: 'cover', backgroundPosition: 'center top',
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  {profile.premium && (
                    <div className="mb-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold"
                      style={{ background: 'rgba(245,200,66,0.15)', border: '1px solid rgba(245,200,66,0.25)', color: '#F5C842' }}>
                      <Crown size={9} /> VIP
                    </div>
                  )}
                  <div className="font-serif text-xl font-semibold text-white leading-tight">{profile.name}</div>
                  <div className="text-xs text-white/50 mt-0.5">{profile.age} лет · {profile.city}</div>

                  {/* stats */}
                  <div className="mt-3 flex gap-4">
                    <div>
                      <div className="text-sm font-bold text-white tabular-nums">{profile.fans.toLocaleString()}</div>
                      <div className="text-[10px] text-white/35">фанатов</div>
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">{profile.packs.length}</div>
                      <div className="text-[10px] text-white/35">паков</div>
                    </div>
                    <div>
                      <div className="text-sm font-bold" style={{ color: profile.online ? '#3DFF8A' : '#5C5478' }}>
                        {profile.online ? '●' : '●'}
                      </div>
                      <div className="text-[10px] text-white/35">{profile.online ? 'онлайн' : 'офлайн'}</div>
                    </div>
                  </div>

                  {/* chat btn */}
                  <motion.button
                    onClick={handleChat}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-semibold text-white"
                    style={{ background: 'linear-gradient(135deg,#FF4D8D,#B94FFF)', boxShadow: '0 4px 16px rgba(255,77,141,0.25)' }}
                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                  >
                    <MessageCircle size={13} /> Написать
                  </motion.button>
                </div>
              </div>

              {/* ── right: content ── */}
              <div className="flex flex-1 flex-col min-w-0 overflow-hidden">
                {/* close */}
                <div className="flex-shrink-0 flex items-center justify-between px-5 pt-4 pb-3"
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <p className="text-xs text-white/45 leading-relaxed line-clamp-2 pr-4">{profile.bio}</p>
                  <motion.button
                    onClick={closeProfileOverlay}
                    className="flex-shrink-0 flex h-7 w-7 items-center justify-center rounded-xl"
                    style={{ background: 'rgba(255,255,255,0.05)' }}
                    whileHover={{ background: 'rgba(255,255,255,0.1)' }} whileTap={{ scale: 0.92 }}
                  >
                    <X size={14} className="text-white/50" />
                  </motion.button>
                </div>

                {/* packs scroll */}
                <div className="flex-1 overflow-y-auto no-scrollbar px-5 py-4 space-y-4">

                  {(['photo', 'video', 'vip'] as const).map(type => {
                    const packs = profile.packs.filter(pk => pk.type === type)
                    if (!packs.length) return null
                    const typeLabel = type === 'photo' ? 'Фото паки' : type === 'video' ? 'Видео паки' : 'VIP'
                    const TypeIcon = type === 'photo' ? Image : type === 'video' ? Video : Crown
                    const accentColor = type === 'vip' ? '#F5C842' : type === 'video' ? '#B94FFF' : '#FF4D8D'
                    return (
                      <div key={type}>
                        {/* section label */}
                        <div className="flex items-center gap-1.5 mb-2.5">
                          <TypeIcon size={11} style={{ color: accentColor }} />
                          <span className="text-[10px] font-semibold uppercase tracking-widest"
                            style={{ color: 'rgba(255,255,255,0.25)' }}>
                            {typeLabel}
                          </span>
                        </div>

                        <div className="space-y-2">
                          {packs.map(pk => {
                            const bought = purchasedPacks.includes(`${profile.name}-${pk.id}`)
                            return (
                              <div
                                key={pk.id}
                                className="flex items-center gap-3 rounded-xl px-3.5 py-3"
                                style={{
                                  background: 'rgba(255,255,255,0.02)',
                                  border: '1px solid rgba(255,255,255,0.05)',
                                }}
                              >
                                {/* icon */}
                                <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl text-lg"
                                  style={{ background: `${accentColor}10` }}>
                                  {pk.emoji}
                                </div>

                                {/* info */}
                                <div className="flex-1 min-w-0">
                                  <div className="text-xs font-medium text-white/80 truncate">{pk.title}</div>
                                  <div className="text-[10px] text-white/30 mt-0.5">
                                    {pk.count} {type === 'video' ? 'видео' : 'фото'}
                                  </div>
                                </div>

                                {/* action */}
                                {bought ? (
                                  <span className="text-[10px] font-semibold" style={{ color: '#3DFF8A' }}>✓ Куплено</span>
                                ) : (
                                  <motion.button
                                    onClick={() => handleBuyPack(pk.id, pk.price)}
                                    className="flex-shrink-0 rounded-lg px-3 py-1.5 text-[11px] font-semibold transition-all"
                                    style={{
                                      background: `${accentColor}12`,
                                      border: `1px solid ${accentColor}28`,
                                      color: accentColor,
                                    }}
                                    whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                                  >
                                    {pk.price} 🪙
                                  </motion.button>
                                )}
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    )
                  })}

                  {/* Telegram VIP */}
                  {profile.telegram && (
                    <div className="rounded-xl px-4 py-3.5"
                      style={{ background: 'rgba(245,200,66,0.04)', border: '1px solid rgba(245,200,66,0.12)' }}>
                      <div className="flex items-center justify-between mb-2.5">
                        <div className="flex items-center gap-1.5">
                          <Crown size={11} className="text-gold" />
                          <span className="text-xs font-semibold text-gold">VIP Telegram</span>
                        </div>
                        <span className="text-[10px] text-white/30">
                          {profile.telegram.taken}/{profile.telegram.slots} мест
                        </span>
                      </div>
                      {/* progress */}
                      <div className="h-1 rounded-full mb-3"
                        style={{ background: 'rgba(255,255,255,0.05)' }}>
                        <div className="h-full rounded-full"
                          style={{
                            width: `${(profile.telegram.taken / profile.telegram.slots) * 100}%`,
                            background: 'rgba(245,200,66,0.5)',
                          }} />
                      </div>
                      <motion.button
                        onClick={() => {
                          if (balance < profile.telegram!.price) { toast.error('Недостаточно монет', { style: toastStyle }); return }
                          toast.success('Telegram куплен! 👑', { style: toastStyle })
                        }}
                        className="rounded-lg px-4 py-2 text-xs font-semibold text-gold transition-all"
                        style={{ background: 'rgba(245,200,66,0.1)', border: '1px solid rgba(245,200,66,0.2)' }}
                        whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                      >
                        Купить доступ · {profile.telegram.price} 🪙
                      </motion.button>
                    </div>
                  )}

                  <div className="h-2" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
