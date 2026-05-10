import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Phone, Video, MoreVertical, ChevronLeft, Star, Crown } from 'lucide-react'
import { useStore } from '../store/useStore'
import { clsx } from 'clsx'

const quickReplies = ['Привет!', 'Как дела?', 'Расскажи о себе', 'Ты очень красивая']

export default function Chat() {
  const { currentChat, messages, sendMessage, setCurrentChat, openProfileOverlay, profiles, conversations, sendingChats, setScreen } = useStore()
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [showQuick, setShowQuick] = useState(true)
  const [showSidebar, setShowSidebar] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const profile = profiles.find(p => p.name === currentChat)
  const msgs = messages[currentChat] ?? []
  const isTyping = typing || sendingChats.includes(currentChat)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [msgs, isTyping])

  const handleSend = async () => {
    const text = input.trim()
    if (!text) return
    setInput('')
    setShowQuick(false)
    setTyping(true)
    await sendMessage(text)
    setTyping(false)
  }

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() }
  }

  const handleQuick = async (text: string) => {
    setInput('')
    setShowQuick(false)
    setTyping(true)
    await sendMessage(text)
    setTyping(false)
  }

  return (
    <div className="flex h-full bg-bg-cream">
      {/* Conversations sidebar - Desktop */}
      <div className="hidden lg:flex w-80 flex-shrink-0 flex-col bg-bg-surface border-r border-black/5">
        <div className="px-5 pt-5 pb-4 flex-shrink-0">
          <h2 className="font-serif text-2xl font-medium text-text-primary mb-4">Сообщения</h2>
          <div className="flex gap-2">
            {['Все', 'Онлайн'].map(tab => (
              <button 
                key={tab} 
                className={clsx(
                  'rounded-full px-4 py-2 text-xs font-medium transition-all',
                  tab === 'Все' 
                    ? 'bg-primary text-white' 
                    : 'bg-bg-elevated text-text-muted hover:text-text-secondary'
                )}
              >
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
                className={clsx(
                  'flex items-center gap-3 px-5 py-4 cursor-pointer transition-colors relative',
                  active ? 'bg-bg-elevated' : 'hover:bg-bg-muted'
                )}
                whileTap={{ scale: 0.99 }}
              >
                {active && (
                  <motion.div 
                    layoutId="conv-active" 
                    className="absolute left-0 top-2 bottom-2 w-1 rounded-full bg-primary" 
                  />
                )}
                <div className="relative flex-shrink-0">
                  <div 
                    className={clsx(
                      'h-12 w-12 rounded-full overflow-hidden border-2',
                      active ? 'border-primary' : 'border-transparent'
                    )}
                  >
                    {p?.photo ? (
                      <img src={p.photo} alt={c.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-bg-elevated flex items-center justify-center text-xl">
                        {c.emoji}
                      </div>
                    )}
                  </div>
                  {c.online && (
                    <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-bg-surface bg-online" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="font-medium text-sm text-text-primary truncate">{c.name}</span>
                      {p?.premium && <Crown size={12} className="text-gold" />}
                    </div>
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

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {showSidebar && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/20 z-40 lg:hidden"
              onClick={() => setShowSidebar(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed left-0 top-0 bottom-0 w-80 bg-bg-surface shadow-soft-lg z-50 lg:hidden flex flex-col"
            >
              <div className="px-5 pt-5 pb-4 flex-shrink-0">
                <h2 className="font-serif text-2xl font-medium text-text-primary mb-4">Сообщения</h2>
              </div>
              <div className="flex-1 overflow-y-auto no-scrollbar">
                {conversations.map(c => {
                  const p = profiles.find(x => x.name === c.name)
                  return (
                    <button
                      key={c.name}
                      onClick={() => { setCurrentChat(c.name); setShowSidebar(false) }}
                      className="flex items-center gap-3 px-5 py-4 w-full text-left hover:bg-bg-muted transition-colors"
                    >
                      <div className="relative flex-shrink-0">
                        <div className="h-12 w-12 rounded-full overflow-hidden">
                          {p?.photo && <img src={p.photo} alt={c.name} className="w-full h-full object-cover" />}
                        </div>
                        {c.online && (
                          <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-bg-surface bg-online" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="font-medium text-sm text-text-primary">{c.name}</span>
                        <div className="text-xs text-text-muted truncate">{c.preview}</div>
                      </div>
                      {c.unread > 0 && (
                        <div className="w-5 h-5 rounded-full bg-primary text-[10px] font-bold text-white flex items-center justify-center">
                          {c.unread}
                        </div>
                      )}
                    </button>
                  )
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Chat main */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Header */}
        <div className="flex-shrink-0 flex items-center gap-3 px-4 py-3 bg-bg-surface border-b border-black/5">
          <button 
            onClick={() => setShowSidebar(true)}
            className="lg:hidden w-10 h-10 rounded-xl bg-bg-elevated flex items-center justify-center"
          >
            <ChevronLeft size={20} className="text-text-secondary" />
          </button>

          <motion.button
            className="relative h-11 w-11 flex-shrink-0 rounded-full overflow-hidden"
            whileHover={{ scale: 1.05 }}
            onClick={() => profile && openProfileOverlay(profile.name)}
          >
            {profile?.photo && (
              <img src={profile.photo} alt={profile.name} className="w-full h-full object-cover" />
            )}
            {profile?.online && (
              <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-bg-surface bg-online" />
            )}
          </motion.button>

          <div 
            className="flex-1 min-w-0 cursor-pointer" 
            onClick={() => profile && openProfileOverlay(profile.name)}
          >
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-sm text-text-primary">{currentChat}</span>
              {profile?.premium && <Crown size={12} className="text-gold" />}
            </div>
            <div className={`text-xs ${profile?.online ? 'text-online' : 'text-text-muted'}`}>
              {profile?.online ? 'Онлайн' : 'Не в сети'}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <motion.button 
              className="w-10 h-10 rounded-xl bg-bg-elevated flex items-center justify-center hover:bg-bg-muted transition-colors" 
              whileHover={{ scale: 1.05 }} 
              whileTap={{ scale: 0.95 }}
            >
              <Phone size={18} className="text-text-secondary" />
            </motion.button>
            <motion.button 
              className="w-10 h-10 rounded-xl bg-bg-elevated flex items-center justify-center hover:bg-bg-muted transition-colors" 
              whileHover={{ scale: 1.05 }} 
              whileTap={{ scale: 0.95 }}
            >
              <Video size={18} className="text-text-secondary" />
            </motion.button>
            <motion.button
              className="w-10 h-10 rounded-xl bg-bg-elevated flex items-center justify-center hover:bg-bg-muted transition-colors"
              whileHover={{ scale: 1.05 }} 
              whileTap={{ scale: 0.95 }}
              onClick={() => profile && openProfileOverlay(profile.name)}
            >
              <Star size={18} className="text-text-secondary" />
            </motion.button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-2 bg-bg-cream">
          {/* Date divider */}
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px flex-1 bg-black/5" />
            <span className="text-xs text-text-muted px-2">Сегодня</span>
            <div className="h-px flex-1 bg-black/5" />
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
                {m.from === 'her' && profile?.photo && (
                  <div className="flex-shrink-0 h-8 w-8 rounded-full overflow-hidden mb-0.5">
                    <img src={profile.photo} alt={profile.name} className="w-full h-full object-cover" />
                  </div>
                )}
                <div className={clsx('max-w-[75%] flex flex-col', m.from === 'me' ? 'items-end' : 'items-start')}>
                  <div
                    className={clsx(
                      'rounded-2xl px-4 py-2.5 text-sm leading-relaxed',
                      m.from === 'me' ? 'rounded-br-sm' : 'rounded-bl-sm'
                    )}
                    style={m.from === 'me'
                      ? { 
                          background: 'linear-gradient(135deg, #D4956A, #C9A86C)', 
                          color: '#fff', 
                          boxShadow: '0 4px 16px rgba(212, 149, 106, 0.25)' 
                        }
                      : { 
                          background: '#FFFFFF', 
                          color: '#2D2A26', 
                          border: '1px solid rgba(0, 0, 0, 0.05)',
                          boxShadow: '0 2px 8px rgba(45, 42, 38, 0.06)'
                        }
                    }
                  >
                    {m.text}
                  </div>
                  <span className="mt-1 text-[10px] text-text-muted">{m.time}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Typing indicator */}
          <AnimatePresence>
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: 10 }}
                className="flex items-end gap-3"
              >
                {profile?.photo && (
                  <div className="flex-shrink-0 h-8 w-8 rounded-full overflow-hidden">
                    <img src={profile.photo} alt={profile.name} className="w-full h-full object-cover" />
                  </div>
                )}
                <div 
                  className="rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5 bg-bg-surface border border-black/5"
                >
                  {[0, 1, 2].map(i => (
                    <motion.div 
                      key={i} 
                      className="h-2 w-2 rounded-full bg-text-muted"
                      animate={{ scale: [1, 1.3, 1], opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }} 
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div ref={messagesEndRef} />
        </div>

        {/* Quick replies */}
        <AnimatePresence>
          {showQuick && msgs.length < 3 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }} 
              animate={{ opacity: 1, height: 'auto' }} 
              exit={{ opacity: 0, height: 0 }}
              className="flex-shrink-0 flex gap-2 px-4 pb-2 overflow-x-auto no-scrollbar bg-bg-cream"
            >
              {quickReplies.map(q => (
                <motion.button
                  key={q}
                  onClick={() => handleQuick(q)}
                  className="flex-shrink-0 rounded-full px-4 py-2 text-xs text-primary bg-primary/10 border border-primary/20 transition-all hover:bg-primary/15"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {q}
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Input */}
        <div className="flex-shrink-0 px-4 pb-4 pt-2 bg-bg-cream">
          <div className="flex items-end gap-3 rounded-2xl p-3 bg-bg-surface border border-black/5 shadow-soft">
            <textarea
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Написать сообщение..."
              rows={1}
              className="flex-1 resize-none bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none leading-relaxed max-h-24"
              style={{ minHeight: '24px' }}
            />
            <motion.button
              onClick={handleSend}
              disabled={!input.trim()}
              className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl transition-all disabled:opacity-30"
              style={{
                background: input.trim() 
                  ? 'linear-gradient(135deg, #D4956A, #C9A86C)' 
                  : '#F5F1EA',
                boxShadow: input.trim() ? '0 4px 16px rgba(212, 149, 106, 0.3)' : 'none',
              }}
              whileHover={{ scale: 1.05 }} 
              whileTap={{ scale: 0.95 }}
            >
              <Send size={16} className={input.trim() ? 'text-white' : 'text-text-muted'} />
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  )
}
