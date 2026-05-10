import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Crown, Coins, Gift, Sparkles } from 'lucide-react'
import toast from 'react-hot-toast'
import { useStore } from '../store/useStore'

/* Data */
const coins = [
  { id: 1, label: 'Старт',    amount: 100,  bonus: 0,   price: 99,   emoji: '🪙' },
  { id: 2, label: 'Стандарт', amount: 300,  bonus: 30,  price: 249,  emoji: '💎', hot: true },
  { id: 3, label: 'Выгодный', amount: 600,  bonus: 100, price: 449,  emoji: '💰' },
  { id: 4, label: 'Максимум', amount: 1500, bonus: 300, price: 999,  emoji: '👑' },
]

const vipPlans = [
  { id: 1, duration: '1 месяц',  price: 499,  perMonth: 499  },
  { id: 2, duration: '3 месяца', price: 999,  perMonth: 333, popular: true, save: '-33%' },
  { id: 3, duration: '12 месяцев', price: 2499, perMonth: 208, save: '-58%' },
]

const vipFeatures = [
  'Безлимитные сообщения',
  'Полный доступ ко всем профилям',
  'Ежедневно +100 монет',
  '3 бесплатных спина в день',
  'VIP-значок в профиле',
  'Приоритетный ответ',
]

const deals = [
  { emoji: '⚡', title: 'Быстрый старт', subtitle: '500 монет + 1 мес VIP', price: '699 ₽', was: '1 499 ₽', tag: '-53%' },
  { emoji: '💎', title: 'Мегасет',       subtitle: '2 000 монет + 3 мес VIP', price: '1 999 ₽', was: '4 500 ₽', tag: '-56%' },
  { emoji: '🎁', title: 'Подарочный',    subtitle: '300 монет + 3 девушки',   price: '399 ₽', was: '900 ₽',  tag: '-56%' },
]

type Tab = 'coins' | 'vip' | 'deals'

export default function Store() {
  const [tab, setTab] = useState<Tab>('coins')
  const { balance, addBalance } = useStore()

  const tabItems: { id: Tab; label: string; icon: typeof Coins }[] = [
    { id: 'coins', label: 'Монеты', icon: Coins },
    { id: 'vip', label: 'VIP', icon: Crown },
    { id: 'deals', label: 'Сеты', icon: Gift },
  ]

  return (
    <div className="min-h-full bg-bg-cream pb-4">
      {/* Header */}
      <div className="px-4 pt-4 pb-2">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="font-serif text-2xl font-medium text-text-primary">Магазин</h1>
            <p className="text-xs text-text-muted">Монеты, VIP и специальные предложения</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-bg-surface border border-black/5 shadow-soft">
            <Coins size={18} className="text-gold" />
            <span className="font-bold text-text-primary">{balance.toLocaleString()}</span>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 p-1 bg-bg-surface rounded-xl shadow-soft">
          {tabItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
                tab === id
                  ? 'bg-primary text-white shadow-soft'
                  : 'text-text-muted hover:text-text-secondary'
              }`}
            >
              <Icon size={16} />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="px-4 pt-4">
        <AnimatePresence mode="wait">
          {/* Coins Tab */}
          {tab === 'coins' && (
            <motion.div
              key="coins"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 gap-3">
                {coins.map((c, i) => (
                  <motion.div
                    key={c.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className={`relative card-premium p-5 ${c.hot ? 'ring-2 ring-primary/30' : ''}`}
                  >
                    {c.hot && (
                      <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-primary text-white text-[10px] font-bold">
                        Популярное
                      </div>
                    )}

                    <div className="text-3xl mb-2">{c.emoji}</div>
                    
                    <div className="flex items-baseline gap-1 mb-1">
                      <span className="text-2xl font-bold text-text-primary">{c.amount}</span>
                      <span className="text-sm text-text-muted">монет</span>
                    </div>
                    
                    {c.bonus > 0 && (
                      <div className="text-xs text-online font-medium mb-3">
                        + {c.bonus} бонус
                      </div>
                    )}

                    <motion.button
                      onClick={() => {
                        addBalance(c.amount + c.bonus)
                        toast.success(`+${c.amount + c.bonus} монет зачислено!`)
                      }}
                      className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all ${
                        c.hot
                          ? 'btn-primary'
                          : 'bg-bg-elevated text-text-primary border border-black/5 hover:border-primary/30'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {c.price} ₽
                    </motion.button>
                  </motion.div>
                ))}
              </div>

              {/* Usage info */}
              <div className="card-premium p-4">
                <p className="text-xs text-text-muted uppercase tracking-wider mb-3">На что тратить монеты</p>
                <div className="flex flex-wrap gap-2">
                  {['Фото паки', 'Видео паки', 'VIP Telegram', 'Казино', 'Чаты'].map(item => (
                    <span key={item} className="tag-pill">{item}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* VIP Tab */}
          {tab === 'vip' && (
            <motion.div
              key="vip"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              {/* VIP Features */}
              <div className="card-premium p-4">
                <div className="flex items-center gap-2 mb-4">
                  <Crown size={18} className="text-gold" />
                  <span className="font-medium text-text-primary">Преимущества VIP</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {vipFeatures.map((feature, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center gap-2 text-sm text-text-secondary"
                    >
                      <Check size={14} className="text-online flex-shrink-0" strokeWidth={2.5} />
                      <span className="truncate">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* VIP Plans */}
              <div className="space-y-3">
                {vipPlans.map((plan, i) => (
                  <motion.div
                    key={plan.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.07 }}
                    className={`card-premium p-4 ${plan.popular ? 'ring-2 ring-gold/30' : ''}`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-text-primary">{plan.duration}</span>
                          {plan.save && (
                            <span className="px-2 py-0.5 rounded-full bg-online/10 text-online text-[10px] font-bold">
                              {plan.save}
                            </span>
                          )}
                          {plan.popular && (
                            <span className="px-2 py-0.5 rounded-full bg-gold/10 text-gold text-[10px] font-bold">
                              Выгодно
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-text-muted mt-0.5">
                          {plan.perMonth} ₽ / месяц
                        </div>
                      </div>

                      <motion.button
                        onClick={() => toast.success('VIP активирован!')}
                        className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                          plan.popular
                            ? 'bg-gold text-white shadow-glow-gold'
                            : 'bg-bg-elevated text-text-primary border border-black/5 hover:border-gold/30'
                        }`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {plan.price} ₽
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Deals Tab */}
          {tab === 'deals' && (
            <motion.div
              key="deals"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-3"
            >
              {deals.map((d, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className="card-premium p-4 flex items-center gap-4"
                >
                  <span className="text-3xl flex-shrink-0">{d.emoji}</span>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-text-primary">{d.title}</span>
                      <span className="px-2 py-0.5 rounded-full bg-online/10 text-online text-[10px] font-bold">
                        {d.tag}
                      </span>
                    </div>
                    <div className="text-xs text-text-muted">{d.subtitle}</div>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <div className="font-bold text-text-primary">{d.price}</div>
                    <div className="text-xs text-text-muted line-through">{d.was}</div>
                  </div>

                  <motion.button
                    onClick={() => toast.success('Куплено!')}
                    className="btn-primary py-2 px-4 text-sm"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Купить
                  </motion.button>
                </motion.div>
              ))}

              {/* Special offer banner */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="relative overflow-hidden rounded-3xl p-6 text-center"
                style={{
                  background: 'linear-gradient(135deg, #D4956A, #C9A86C)',
                }}
              >
                <Sparkles size={32} className="mx-auto mb-2 text-white/80" />
                <h3 className="font-serif text-xl text-white mb-1">Специальное предложение</h3>
                <p className="text-sm text-white/80 mb-4">Скидка 50% на первую покупку</p>
                <button className="px-6 py-2.5 rounded-xl bg-white text-primary font-semibold text-sm">
                  Активировать
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
