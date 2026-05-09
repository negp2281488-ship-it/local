import { motion } from 'framer-motion'
import { ArrowRight, Shield, X, Zap } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import OrbBackground from '../components/ui/OrbBackground'
import { useStore } from '../store/useStore'

const floatCards = [
  { w: 140, h: 190, top: '6%', left: '3%', delay: 0, grad: 'linear-gradient(160deg,#2e0f1a,#5a1040)', emoji: '🌸', blur: false },
  { w: 120, h: 165, top: '50%', left: '6%', delay: 1.2, grad: 'linear-gradient(160deg,#0f1a2e,#102050)', emoji: '✨', blur: true },
  { w: 110, h: 150, top: '78%', left: '15%', delay: 0.4, grad: 'linear-gradient(160deg,#2e1f0f,#503010)', emoji: '💫', blur: false },
  { w: 140, h: 190, top: '5%', right: '3%', delay: 0.7, grad: 'linear-gradient(160deg,#0f2e1a,#105025)', emoji: '🌺', blur: false },
  { w: 120, h: 165, top: '48%', right: '5%', delay: 1.8, grad: 'linear-gradient(160deg,#1a0f2e,#301060)', emoji: '🦋', blur: true },
  { w: 105, h: 145, top: '76%', right: '13%', delay: 0.2, grad: 'linear-gradient(160deg,#2e1a0f,#602010)', emoji: '🌙', blur: false },
]

const features = [
  { icon: <Zap size={14} />, text: 'Живые AI-девушки' },
  { icon: <Shield size={14} />, text: 'Полная конфиденциальность' },
]

export default function Welcome() {
  const {
    setScreen,
    login,
    register,
    authStatus,
    authError,
    authMode,
    setAuthMode,
    token,
    user,
    authPanelOpen,
    openAuth,
    closeAuth,
  } = useStore()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')

  const isLoading = authStatus === 'loading'
  const isRegister = authMode === 'register'

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!email.trim() || !password.trim()) return

    const ok = isRegister
      ? await register({ email: email.trim(), password, firstName: firstName.trim() || 'Velvet', lastName: lastName.trim() || 'User' })
      : await login(email.trim(), password)

    if (ok) {
      toast.success(isRegister ? 'Аккаунт создан' : 'Вход выполнен')
      setScreen('discover')
    }
  }

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-bg-deep">
      <OrbBackground />

      {floatCards.map((card, index) => (
        <motion.div
          key={index}
          className="absolute overflow-hidden rounded-2xl border border-white/5"
          style={{
            width: card.w,
            height: card.h,
            top: card.top,
            left: card.left,
            right: card.right,
            background: card.grad,
          }}
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 8 + index, repeat: Infinity, ease: 'easeInOut', delay: card.delay }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.22 }}
        >
          {card.blur && (
            <div className="absolute inset-0" style={{ backdropFilter: 'blur(8px)', background: 'rgba(7,6,13,0.3)' }} />
          )}
          <div className="absolute inset-0 flex items-center justify-center text-4xl opacity-70">
            {card.blur ? '🔒' : card.emoji}
          </div>
        </motion.div>
      ))}

      <motion.div
        className="relative z-10 flex w-full max-w-[460px] flex-col items-center px-6 text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          className="mb-5 flex items-center gap-3"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7 }}
        >
          <div
            className="h-14 w-14 flex-shrink-0 overflow-hidden rounded-2xl"
            style={{ boxShadow: '0 0 28px rgba(185,79,255,0.35), 0 0 60px rgba(255,77,141,0.12)' }}
          >
            <img src="/logo.png" alt="Velvet" className="h-full w-full object-cover object-top" />
          </div>
          <span className="font-serif text-3xl font-semibold tracking-widest text-gradient-white">Velvet</span>
        </motion.div>

        <motion.div
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 px-4 py-1.5"
          style={{ background: 'rgba(255,77,141,0.08)' }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <span className="inline-block h-2 w-2 rounded-full bg-green animate-pulse" />
          <span className="text-xs font-medium text-primary">847 онлайн прямо сейчас</span>
        </motion.div>

        <motion.h1
          className="mb-3 font-serif text-5xl font-light leading-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <span className="text-gradient-white">Живые</span>
          <br />
          <span className="text-gradient-pink italic">знакомства</span>
        </motion.h1>

        <motion.p
          className="mb-8 max-w-xs text-base leading-relaxed text-text-secondary"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
        >
          Общайся с живыми AI-девушками. Эксклюзивный контент, приватные чаты и незабываемые впечатления.
        </motion.p>

        <motion.div
          className="mb-8 flex gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
        >
          {features.map((feature, index) => (
            <div key={index} className="flex items-center gap-1.5 text-xs text-text-secondary">
              <span className="text-primary">{feature.icon}</span>
              {feature.text}
            </div>
          ))}
        </motion.div>

        {token ? (
          <motion.div
            className="flex w-full flex-col gap-3 sm:flex-row"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
          >
            <motion.button
              className="btn-primary flex flex-1 items-center justify-center gap-2 py-4 text-base"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setScreen('discover')}
            >
              {user ? `${user.first_name}, войти` : 'Войти в Velvet'}
              <ArrowRight size={18} />
            </motion.button>
            <motion.button
              className="btn-ghost flex flex-1 items-center justify-center py-4 text-sm"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setScreen('swipe')}
            >
              Смотреть анкеты
            </motion.button>
          </motion.div>
        ) : !authPanelOpen ? (
          <motion.div
            className="flex w-full flex-col gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
          >
            <div className="flex flex-col gap-3 sm:flex-row">
              <motion.button
                className="btn-primary flex flex-1 items-center justify-center gap-2 py-4 text-base"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setScreen('discover')}
              >
                Смотреть анкеты
                <ArrowRight size={18} />
              </motion.button>
              <motion.button
                className="btn-ghost flex flex-1 items-center justify-center py-4 text-sm"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => openAuth('login')}
              >
                Войти
              </motion.button>
            </div>
            <button
              type="button"
              onClick={() => openAuth('register')}
              className="text-xs font-semibold text-primary/90 transition-colors hover:text-primary"
            >
              Создать новый аккаунт
            </button>
          </motion.div>
        ) : (
          <motion.form
            onSubmit={handleSubmit}
            className="w-full rounded-2xl border border-white/10 bg-white/[0.035] p-3 text-left backdrop-blur-xl"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
          >
            <div className="mb-3 flex items-center gap-2">
              <div className="grid flex-1 grid-cols-2 gap-2 rounded-xl bg-white/[0.04] p-1">
                {(['login', 'register'] as const).map(mode => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setAuthMode(mode)}
                    className="rounded-lg px-3 py-2 text-xs font-semibold transition-all"
                    style={authMode === mode ? { background: 'rgba(255,77,141,0.16)', color: '#FF4D8D' } : { color: '#9B93B8' }}
                  >
                    {mode === 'login' ? 'Вход' : 'Регистрация'}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={closeAuth}
                className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-text-muted transition-colors hover:text-white"
              >
                <X size={15} />
              </button>
            </div>

            {isRegister && (
              <div className="mb-2 grid grid-cols-2 gap-2">
                <input
                  value={firstName}
                  onChange={e => setFirstName(e.target.value)}
                  placeholder="Имя"
                  className="min-w-0 rounded-xl border border-white/10 bg-black/20 px-3 py-2.5 text-sm outline-none placeholder:text-text-muted focus:border-primary/40"
                />
                <input
                  value={lastName}
                  onChange={e => setLastName(e.target.value)}
                  placeholder="Фамилия"
                  className="min-w-0 rounded-xl border border-white/10 bg-black/20 px-3 py-2.5 text-sm outline-none placeholder:text-text-muted focus:border-primary/40"
                />
              </div>
            )}

            <div className="grid gap-2">
              <input
                value={email}
                onChange={e => setEmail(e.target.value)}
                type="email"
                placeholder="Email"
                autoComplete="email"
                className="rounded-xl border border-white/10 bg-black/20 px-3 py-2.5 text-sm outline-none placeholder:text-text-muted focus:border-primary/40"
              />
              <input
                value={password}
                onChange={e => setPassword(e.target.value)}
                type="password"
                placeholder="Пароль"
                autoComplete={isRegister ? 'new-password' : 'current-password'}
                className="rounded-xl border border-white/10 bg-black/20 px-3 py-2.5 text-sm outline-none placeholder:text-text-muted focus:border-primary/40"
              />
            </div>

            {authError && <div className="mt-2 text-xs text-primary">{authError}</div>}

            <motion.button
              type="submit"
              disabled={isLoading || !email.trim() || !password.trim()}
              className="btn-primary mt-3 flex w-full items-center justify-center gap-2 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-50"
              whileHover={{ scale: isLoading ? 1 : 1.02 }}
              whileTap={{ scale: isLoading ? 1 : 0.98 }}
            >
              {isLoading ? 'Подключение...' : isRegister ? 'Создать аккаунт' : 'Войти и продолжить'}
              <ArrowRight size={16} />
            </motion.button>
          </motion.form>
        )}

        <motion.p
          className="mt-5 text-xs text-text-muted"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          18+ · Только для взрослых · Контент создан ИИ
        </motion.p>
      </motion.div>
    </div>
  )
}
