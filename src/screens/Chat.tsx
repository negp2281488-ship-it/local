import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Phone, Video, MoreVertical, ChevronLeft, Star } from 'lucide-react'
import { useStore } from '../store/useStore'
import { profiles, conversations } from '../data'
import { clsx } from 'clsx'

const quickReplies = ['Привет! 👋', 'Как дела? 😊', 'Ты красивая 🌸', 'Расскажи о себе']

export default function Chat() {
  const { currentChat, messages, sendMessage, setCurrentChat, openProfileOverlay } = useStore()
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [showQuick, setShowQuick] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const profile = profiles.find(p => p.name === currentChat)
  const msgs = messages[currentChat] ?? []

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [msgs, typing])

  const handleSend = () => {
    const text = input.trim()
    if (!text) return
    setInput('')
    setShowQuick(false)
    sendMessage(text)
    setTyping(true)
    setTimeout(() => setTyping(false), 2600)
  }

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() }
  }

  const handleQuick = (text: string) => {
    setInput('')
    setShowQuick(false)
    sendMessage(text)
    setTyping(true)
    setTimeout(() => setTyping(false), 2600)
  }

  return (
    <div className="flex h-full overflow-hidden">
      {/* Conversations sidebar */}
      <div className="w-72 flex-shrink-0 flex flex-col border-r border-white/5 glass">
        <div className="px-5 pt-5 pb-4 flex-shrink-0">
          <h2 className="font-serif text-2xl font-light text-gradient-white mb-4">Чаты</h2>
          <div className="flex gap-2">
            {['Все', 'Онлайн'].map(tab => (
              <button key={tab} className={clsx('rounded-full px-3 py-1 text-xs font-medium transition-all',
                tab === 'Все' ? 'bg-primary/15 text-primary' : 'text-text-muted hover:text-text-secondary')}>
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar">
          {conversations.map(c => {
            const active = c.name === currentChat
            const p = profiles.find(x => x.name === c.name)
            return (
              <motion.div
                key={c.name}
                onClick={() => setCurrentChat(c.name)}
                className={clsx('flex items-center gap-3 px-4 py-3.5 cursor-pointer transition-colors relative',
                  active ? 'bg-white/5' : 'hover:bg-white/3')}
                whileTap={{ scale: 0.99 }}
              >
                {active && <motion.div layoutId="conv-active" className="absolute left-0 top-2 bottom-2 w-0.5 rounded-full bg-primary" />}
                <div className="relative flex-shrink-0">
                  <div className="h-12 w-12 rounded-2xl overflow-hidden border-2"
                    style={{
                      borderColor: active ? '#FF4D8D' : 'transparent',
                      backgroundImage: p?.photo ? `url(${p.photo})` : undefined,
                      background: p?.photo ? undefined : p?.grad,
                      backgroundSize: 'cover', backgroundPosition: 'center top',
                    }}>
                    {!p?.photo && <span className="flex h-full items-center justify-center text-xl">{c.emoji}</span>}
                  </div>
                  {c.online && <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-bg-card online-dot" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-sm truncate">{c.name}</span>
                    <span className="text-[10px] text-text-muted flex-shrink-0">{c.time}</span>
                  </div>
                  <div className="text-xs text-text-muted truncate mt-0.5">{c.preview}</div>
                </div>
                {c.unread > 0 && (
                  <div className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                    {c.unread}
                  </div>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Chat main */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Header */}
        <div className="flex-shrink-0 flex items-center gap-3 px-5 py-4 border-b border-white/5 glass">
          <motion.div
            className="relative h-10 w-10 flex-shrink-0 rounded-xl overflow-hidden cursor-pointer"
            whileHover={{ scale: 1.05 }}
            onClick={() => profile && openProfileOverlay(profile.name)}
          >
            <div style={{
              width: '100%', height: '100%',
              backgroundImage: profile?.photo ? `url(${profile.photo})` : undefined,
              background: profile?.photo ? undefined : profile?.grad,
              backgroundSize: 'cover', backgroundPosition: 'center top',
            }} />
            {profile?.online && (
              <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-bg-card online-dot" />
            )}
          </motion.div>
          <div className="flex-1 min-w-0 cursor-pointer" onClick={() => profile && openProfileOverlay(profile.name)}>
            <div className="font-semibold text-sm">{currentChat}</div>
            <div className="text-xs" style={{ color: profile?.online ? '#3DFF8A' : '#5C5478' }}>
              {profile?.online ? '● Онлайн' : '● Не в сети'}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <motion.button className="flex h-9 w-9 items-center justify-center rounded-xl glass-card" whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.94 }}>
              <Phone size={16} className="text-text-secondary" />
            </motion.button>
            <motion.button className="flex h-9 w-9 items-center justify-center rounded-xl glass-card" whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.94 }}>
              <Video size={16} className="text-text-secondary" />
            </motion.button>
            <motion.button
              className="flex h-9 w-9 items-center justify-center rounded-xl glass-card"
              whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.94 }}
              onClick={() => profile && openProfileOverlay(profile.name)}
            >
              <Star size={16} className="text-text-secondary" />
            </motion.button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto no-scrollbar px-5 py-4 space-y-1">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px flex-1 bg-white/5" />
            <span className="text-xs text-text-muted">Сегодня</span>
            <div className="h-px flex-1 bg-white/5" />
          </div>

          <AnimatePresence initial={false}>
            {msgs.map((m) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: 'spring', damping: 25, stiffness: 400 }}
                className={clsx('flex gap-3 items-end', m.from === 'me' ? 'justify-end' : 'justify-start')}
              >
                {m.from === 'her' && (
                  <div className="flex-shrink-0 h-8 w-8 rounded-xl overflow-hidden mb-0.5"
                    style={{
                      backgroundImage: profile?.photo ? `url(${profile.photo})` : undefined,
                      background: profile?.photo ? undefined : profile?.grad,
                      backgroundSize: 'cover', backgroundPosition: 'center top',
                    }}>
                    {!profile?.photo && <span className="flex h-full items-center justify-center text-sm">{profile?.emoji}</span>}
                  </div>
                )}
                <div className={clsx('max-w-[70%] flex flex-col', m.from === 'me' ? 'items-end' : 'items-start')}>
                  <div
                    className={clsx('rounded-2xl px-4 py-2.5 text-sm leading-relaxed', m.from === 'me' ? 'rounded-br-sm' : 'rounded-bl-sm')}
                    style={m.from === 'me'
                      ? { background: 'linear-gradient(135deg,#FF4D8D,#B94FFF)', color: '#fff', boxShadow: '0 4px 16px rgba(255,77,141,0.25)' }
                      : { background: 'rgba(28,24,48,0.8)', color: '#EDE9F5', border: '1px solid rgba(255,255,255,0.06)' }
                    }
                  >
                    {m.text}
                  </div>
                  <span className="mt-1 text-[10px] text-text-muted">{m.time}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Typing */}
          <AnimatePresence>
            {typing && (
              <motion.div
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                className="flex items-end gap-3"
              >
                <div className="flex-shrink-0 h-8 w-8 rounded-xl overflow-hidden"
                  style={{
                    backgroundImage: profile?.photo ? `url(${profile.photo})` : undefined,
                    background: profile?.photo ? undefined : profile?.grad,
                    backgroundSize: 'cover', backgroundPosition: 'center top',
                  }} />
                <div className="rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5"
                  style={{ background: 'rgba(28,24,48,0.8)', border: '1px solid rgba(255,255,255,0.06)' }}>
                  {[0, 1, 2].map(i => (
                    <motion.div key={i} className="h-1.5 w-1.5 rounded-full bg-text-muted"
                      animate={{ scale: [1, 1.4, 1], opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }} />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div ref={messagesEndRef} />
        </div>

        {/* Quick replies */}
        <AnimatePresence>
          {showQuick && (
            <motion.div
              initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
              className="flex-shrink-0 flex gap-2 px-5 pb-2 overflow-x-auto no-scrollbar"
            >
              {quickReplies.map(q => (
                <motion.button
                  key={q}
                  onClick={() => handleQuick(q)}
                  className="flex-shrink-0 rounded-full px-3 py-1.5 text-xs text-text-secondary transition-all"
                  style={{ background: 'rgba(255,77,141,0.08)', border: '1px solid rgba(255,77,141,0.15)' }}
                  whileHover={{ scale: 1.04, color: '#FF4D8D' }}
                  whileTap={{ scale: 0.96 }}
                >
                  {q}
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Input */}
        <div className="flex-shrink-0 px-5 pb-5 pt-2">
          <div className="flex items-end gap-3 rounded-2xl p-3 glass-card">
            <textarea
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Написать сообщение..."
              rows={1}
              className="flex-1 resize-none bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none leading-relaxed max-h-24"
              style={{ minHeight: '22px' }}
            />
            <motion.button
              onClick={handleSend}
              disabled={!input.trim()}
              className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl transition-all disabled:opacity-30"
              style={{
                background: input.trim() ? 'linear-gradient(135deg,#FF4D8D,#B94FFF)' : 'rgba(255,255,255,0.05)',
                boxShadow: input.trim() ? '0 4px 16px rgba(255,77,141,0.3)' : 'none',
              }}
              whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
            >
              <Send size={15} className="text-white" />
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  )
}
