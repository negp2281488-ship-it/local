import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Shield, Lock, MessageCircle, Camera, Video, Radio, Mail, Star, X, Menu, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { useStore } from '../store/useStore'
import { profiles } from '../data'

const features = [
  { icon: Lock, title: 'Эксклюзивный контент', desc: 'Приватные фото и видео' },
  { icon: MessageCircle, title: 'Прямое общение', desc: 'Личные сообщения с авторами' },
  { icon: Shield, title: 'Безопасные платежи', desc: 'Защита по стандартам PCI DSS' },
  { icon: Lock, title: 'Анонимность', desc: 'Полная защита данных' },
]

const contentFormats = [
  { icon: Camera, label: 'Фото' },
  { icon: Video, label: 'Видео' },
  { icon: Radio, label: 'Stories' },
  { icon: Radio, label: 'Стримы' },
  { icon: Mail, label: 'Личные сообщения' },
]

const testimonials = [
  { name: 'Кирилл', rating: 5, text: 'Лучший способ поддержать любимых авторов и получить уникальный контент.' },
  { name: 'Мария', rating: 5, text: 'Чувствую себя частью закрытого комьюнити. Атмосфера и контент на высоте!' },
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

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

  const popularCreators = profiles.slice(0, 4)

  return (
    <div className="min-h-full bg-bg-cream">
      {/* Mobile Header */}
      <header className="sticky top-0 z-50 glass-strong">
        <div className="flex items-center justify-between h-14 px-4 max-w-6xl mx-auto">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl overflow-hidden shadow-soft">
              <img src="/logo.png" alt="Velvet" className="w-full h-full object-cover" />
            </div>
            <span className="font-serif text-xl font-semibold text-text-primary tracking-wide">Velvet</span>
          </div>
          
          <div className="flex items-center gap-2">
            {token ? (
              <button
                onClick={() => setScreen('discover')}
                className="btn-primary py-2 px-4 text-sm"
              >
                Войти
              </button>
            ) : (
              <>
                <button
                  onClick={() => openAuth('login')}
                  className="text-sm font-medium text-text-secondary hover:text-primary transition-colors"
                >
                  Войти
                </button>
                <button
                  onClick={() => setMobileMenuOpen(true)}
                  className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-bg-elevated transition-colors md:hidden"
                >
                  <Menu size={20} className="text-text-secondary" />
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/20 z-50"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed right-0 top-0 bottom-0 w-72 bg-bg-surface shadow-soft-lg z-50 p-6"
            >
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-xl hover:bg-bg-elevated"
              >
                <X size={20} />
              </button>
              <div className="mt-12 space-y-4">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false)
                    openAuth('login')
                  }}
                  className="w-full btn-primary py-3"
                >
                  Войти
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false)
                    openAuth('register')
                  }}
                  className="w-full btn-outline py-3"
                >
                  Регистрация
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative px-4 py-12 md:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
            {/* Hero Image */}
            <motion.div
              className="relative w-full max-w-sm lg:max-w-md order-1 lg:order-2"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-soft-lg">
                <img
                  src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600&h=800&fit=crop&crop=faces,top"
                  alt="Premium content"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                
                {/* Floating badges */}
                <motion.div
                  className="absolute bottom-4 left-4 right-4 glass-card rounded-2xl p-3"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="story-ring">
                      <div className="w-10 h-10 rounded-full overflow-hidden bg-bg-surface">
                        <img src={profiles[0].photo} alt="" className="w-full h-full object-cover" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-text-primary truncate">{profiles[0].name}</p>
                      <p className="text-xs text-text-muted">Новый пост</p>
                    </div>
                    <span className="tag-premium text-[10px]">VIP</span>
                  </div>
                </motion.div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-gold/20 blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 rounded-full bg-gradient-to-br from-gold/15 to-primary/15 blur-2xl" />
            </motion.div>

            {/* Hero Content */}
            <div className="flex-1 text-center lg:text-left order-2 lg:order-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                {/* Status badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-bg-surface border border-black/5 shadow-soft mb-6">
                  <span className="w-2 h-2 rounded-full bg-online animate-pulse" />
                  <span className="text-xs font-medium text-text-secondary">847 авторов онлайн</span>
                </div>

                <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-text-primary leading-tight mb-4">
                  Премиум-подписки<br />
                  <span className="text-gradient-gold italic">на эксклюзивный контент</span>
                </h1>

                <p className="text-base md:text-lg text-text-secondary max-w-md mx-auto lg:mx-0 mb-8 leading-relaxed">
                  Ваши любимые авторы. Ближе, чем когда-либо. Приватные фото, видео и общение.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-8">
                  <motion.button
                    onClick={() => token ? setScreen('discover') : openAuth('register')}
                    className="btn-primary flex items-center justify-center gap-2 py-4 px-8 text-base"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Смотреть контент
                    <ArrowRight size={18} />
                  </motion.button>
                </div>

                {/* Trust badges */}
                <div className="flex items-center gap-6 justify-center lg:justify-start text-xs text-text-muted">
                  <span className="flex items-center gap-1.5">
                    <Lock size={14} className="text-primary" />
                    Эксклюзивно
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Shield size={14} className="text-primary" />
                    Безопасно
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Lock size={14} className="text-primary" />
                    Конфиденциально
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Creators */}
      <section className="px-4 py-12 bg-bg-surface">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-2xl font-medium text-text-primary">Популярные авторы</h2>
            <button 
              onClick={() => setScreen('discover')}
              className="text-sm font-medium text-primary flex items-center gap-1 hover:gap-2 transition-all"
            >
              Смотреть всех
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {popularCreators.map((creator, index) => (
              <motion.button
                key={creator.name}
                onClick={() => {
                  if (token) {
                    useStore.getState().openProfileOverlay(creator.name)
                  } else {
                    openAuth('login')
                  }
                }}
                className="group relative aspect-[3/4] rounded-3xl overflow-hidden shadow-soft hover:shadow-soft-lg transition-all"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <img
                  src={creator.photo}
                  alt={creator.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-white font-medium text-sm">{creator.name}</span>
                    {creator.premium && (
                      <span className="w-4 h-4 rounded-full bg-primary flex items-center justify-center">
                        <Star size={10} className="text-white fill-white" />
                      </span>
                    )}
                  </div>
                  <p className="text-white/70 text-xs">@{creator.name.toLowerCase()}</p>
                </div>

                {creator.online && (
                  <div className="absolute top-3 right-3">
                    <span className="online-dot" />
                  </div>
                )}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-2xl font-medium text-text-primary text-center mb-8">
            Почему выбирают нас
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="card-premium p-5 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="w-12 h-12 rounded-2xl bg-bg-elevated flex items-center justify-center mx-auto mb-3">
                  <feature.icon size={22} className="text-primary" />
                </div>
                <h3 className="text-sm font-semibold text-text-primary mb-1">{feature.title}</h3>
                <p className="text-xs text-text-muted">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Content Formats */}
      <section className="px-4 py-12 bg-bg-surface">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-2xl font-medium text-text-primary text-center mb-8">
            Форматы контента
          </h2>

          <div className="flex flex-wrap justify-center gap-4">
            {contentFormats.map((format, index) => (
              <motion.div
                key={format.label}
                className="flex flex-col items-center gap-2"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="w-16 h-16 rounded-full bg-bg-elevated border border-black/5 flex items-center justify-center">
                  <format.icon size={24} className="text-primary" />
                </div>
                <span className="text-xs text-text-secondary">{format.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-2xl font-medium text-text-primary">Отзывы подписчиков</h2>
            <button className="text-sm font-medium text-primary">Смотреть все</button>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                className="card-premium p-5"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <p className="text-sm text-text-secondary mb-4 leading-relaxed">
                  {`"${testimonial.text}"`}
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-bg-elevated flex items-center justify-center">
                    <span className="text-sm font-medium text-text-primary">{testimonial.name[0]}</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary">{testimonial.name}</p>
                    <div className="flex gap-0.5">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} size={12} className="text-gold fill-gold" />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 18+ Footer */}
      <footer className="px-4 py-8 bg-bg-elevated border-t border-black/5">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-bg-surface border border-black/5 mb-4">
            <span className="text-lg font-bold text-primary">18+</span>
            <span className="text-sm text-text-secondary">Только для совершеннолетних</span>
          </div>
          <p className="text-xs text-text-muted max-w-md mx-auto">
            Мы строго соблюдаем приватность и не разглашаем ваши данные. Безопасность платежей гарантирована.
          </p>
        </div>
      </footer>

      {/* Auth Modal */}
      <AnimatePresence>
        {authPanelOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
              onClick={closeAuth}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed left-4 right-4 top-1/2 -translate-y-1/2 max-w-md mx-auto bg-bg-surface rounded-3xl shadow-soft-lg z-50 p-6"
            >
              <button
                onClick={closeAuth}
                className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-xl hover:bg-bg-elevated transition-colors"
              >
                <X size={20} className="text-text-muted" />
              </button>

              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-soft mx-auto mb-4">
                  <img src="/logo.png" alt="Velvet" className="w-full h-full object-cover" />
                </div>
                <h2 className="font-serif text-2xl font-medium text-text-primary">
                  {isRegister ? 'Создать аккаунт' : 'Вход в Velvet'}
                </h2>
                <p className="text-sm text-text-muted mt-1">
                  {isRegister ? 'Присоединяйтесь к сообществу' : 'Рады видеть вас снова'}
                </p>
              </div>

              {/* Auth tabs */}
              <div className="flex gap-2 p-1 bg-bg-elevated rounded-xl mb-6">
                {(['login', 'register'] as const).map(mode => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setAuthMode(mode)}
                    className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${
                      authMode === mode
                        ? 'bg-bg-surface text-primary shadow-soft'
                        : 'text-text-muted hover:text-text-secondary'
                    }`}
                  >
                    {mode === 'login' ? 'Вход' : 'Регистрация'}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="space-y-3">
                {isRegister && (
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      value={firstName}
                      onChange={e => setFirstName(e.target.value)}
                      placeholder="Имя"
                      className="input-field"
                    />
                    <input
                      value={lastName}
                      onChange={e => setLastName(e.target.value)}
                      placeholder="Фамилия"
                      className="input-field"
                    />
                  </div>
                )}

                <input
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  type="email"
                  placeholder="Email"
                  autoComplete="email"
                  className="input-field"
                />
                <input
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  type="password"
                  placeholder="Пароль"
                  autoComplete={isRegister ? 'new-password' : 'current-password'}
                  className="input-field"
                />

                {authError && (
                  <p className="text-xs text-red-500 bg-red-50 rounded-lg px-3 py-2">{authError}</p>
                )}

                <motion.button
                  type="submit"
                  disabled={isLoading || !email.trim() || !password.trim()}
                  className="btn-primary w-full flex items-center justify-center gap-2 py-4 disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: isLoading ? 1 : 1.02 }}
                  whileTap={{ scale: isLoading ? 1 : 0.98 }}
                >
                  {isLoading ? 'Подключение...' : isRegister ? 'Создать аккаунт' : 'Войти'}
                  <ArrowRight size={18} />
                </motion.button>
              </form>

              <p className="text-xs text-text-muted text-center mt-4">
                Нажимая кнопку, вы подтверждаете, что вам исполнилось 18 лет
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
