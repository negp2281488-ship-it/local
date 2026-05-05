import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Crown } from 'lucide-react'
import toast from 'react-hot-toast'
import { useStore } from '../store/useStore'

const toastStyle = {
  background: '#0F0D1C', color: '#EDE9F5',
  border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', fontSize: '13px',
}

/* ── data ── */
const coins = [
  { id: 1, label: 'Старт',    amount: 100,  bonus: 0,   price: 99,   emoji: '🪙' },
  { id: 2, label: 'Стандарт', amount: 300,  bonus: 30,  price: 249,  emoji: '💎', hot: true },
  { id: 3, label: 'Выгодный', amount: 600,  bonus: 100, price: 449,  emoji: '💰' },
  { id: 4, label: 'Максимум', amount: 1500, bonus: 300, price: 999,  emoji: '👑' },
]

const vipPlans = [
  { id: 1, duration: '1 месяц',  price: 499,  perMonth: 499  },
  { id: 2, duration: '3 месяца', price: 999,  perMonth: 333, popular: true, save: '−33%' },
  { id: 3, duration: '12 месяцев', price: 2499, perMonth: 208, save: '−58%' },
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
  { emoji: '⚡', title: 'Быстрый старт', subtitle: '500 монет + 1 мес VIP', price: '699 ₽', was: '1 499 ₽', tag: '−53%' },
  { emoji: '💎', title: 'Мегасет',       subtitle: '2 000 монет + 3 мес VIP', price: '1 999 ₽', was: '4 500 ₽', tag: '−56%' },
  { emoji: '🎁', title: 'Подарочный',    subtitle: '300 монет + 3 девушки',   price: '399 ₽', was: '900 ₽',  tag: '−56%' },
]

/* ── component ── */
export default function Store() {
  const [tab, setTab] = useState<'coins' | 'vip' | 'deals'>('coins')
  const { balance, addBalance } = useStore()

  return (
    <div className="relative flex h-full flex-col bg-bg-deep overflow-hidden">
      {/* ambient */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full opacity-[0.04]"
          style={{ background: 'radial-gradient(circle, #F5C842, transparent 70%)', transform: 'translate(30%,-30%)' }} />
        <div className="absolute left-0 bottom-0 h-[400px] w-[400px] rounded-full opacity-[0.04]"
          style={{ background: 'radial-gradient(circle, #B94FFF, transparent 70%)', transform: 'translate(-30%,30%)' }} />
      </div>

      <div className="relative z-10 flex h-full flex-col">
        {/* ── header ── */}
        <div className="flex-shrink-0 flex items-center justify-between px-8 pt-7 pb-5">
          <div>
            <h1 className="font-serif text-[26px] font-light tracking-tight text-white">Магазин</h1>
            <p className="mt-0.5 text-xs text-white/30 tracking-wide uppercase">Монеты · VIP · Предложения</p>
          </div>
          <div className="flex items-center gap-2.5 rounded-2xl px-4 py-2.5"
            style={{ background: 'rgba(245,200,66,0.07)', border: '1px solid rgba(245,200,66,0.12)' }}>
            <span className="text-gold font-bold text-sm tabular-nums">{balance}</span>
            <span className="text-base">🪙</span>
          </div>
        </div>

        {/* ── segmented tabs ── */}
        <div className="flex-shrink-0 px-8 mb-6">
          <div className="inline-flex rounded-xl p-0.5"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
            {([['coins','Монеты'], ['vip','VIP'], ['deals','Сеты']] as const).map(([key, label]) => (
              <motion.button
                key={key} onClick={() => setTab(key)}
                className="relative rounded-[10px] px-5 py-2 text-xs font-semibold transition-colors"
                style={{ color: tab === key ? '#EDE9F5' : 'rgba(255,255,255,0.35)' }}
              >
                {tab === key && (
                  <motion.div layoutId="tab-pill" className="absolute inset-0 rounded-[10px]"
                    style={{ background: 'rgba(255,255,255,0.09)', border: '1px solid rgba(255,255,255,0.1)' }}
                    transition={{ type: 'spring', damping: 22, stiffness: 300 }} />
                )}
                <span className="relative z-10">{label}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* ── content ── */}
        <div className="flex-1 overflow-y-auto no-scrollbar px-8 pb-8">
          <AnimatePresence mode="wait">

            {/* ────────── COINS ────────── */}
            {tab === 'coins' && (
              <motion.div key="coins"
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <div className="grid grid-cols-4 gap-4 mb-6">
                  {coins.map((c, i) => (
                    <motion.div
                      key={c.id}
                      initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.06 }}
                      className="relative flex flex-col justify-between rounded-2xl overflow-hidden"
                      style={{
                        padding: '24px 20px',
                        minHeight: 190,
                        background: c.hot ? 'rgba(255,77,141,0.06)' : 'rgba(255,255,255,0.02)',
                        border: c.hot
                          ? '1px solid rgba(255,77,141,0.2)'
                          : '1px solid rgba(255,255,255,0.06)',
                        boxShadow: c.hot ? '0 0 40px rgba(255,77,141,0.06)' : 'none',
                      }}
                      whileHover={{ borderColor: c.hot ? 'rgba(255,77,141,0.35)' : 'rgba(255,255,255,0.12)' }}
                    >
                      {c.hot && (
                        <div className="absolute top-0 inset-x-0 h-px"
                          style={{ background: 'linear-gradient(90deg, transparent, #FF4D8D, transparent)' }} />
                      )}

                      {/* top */}
                      <div>
                        <div className="text-[11px] font-medium uppercase tracking-widest"
                          style={{ color: c.hot ? 'rgba(255,77,141,0.8)' : 'rgba(255,255,255,0.3)' }}>
                          {c.hot ? '★ Популярное' : c.label}
                        </div>
                        <div className="mt-4 flex items-baseline gap-1">
                          <span className="text-[40px] font-thin leading-none text-white tracking-tight tabular-nums">
                            {c.amount}
                          </span>
                          <span className="text-base text-white/40 pb-1">🪙</span>
                        </div>
                        {c.bonus > 0 && (
                          <div className="mt-1.5 text-xs" style={{ color: '#3DFF8A' }}>
                            + {c.bonus} бонус
                          </div>
                        )}
                      </div>

                      {/* buy */}
                      <motion.button
                        onClick={() => {
                          addBalance(c.amount + c.bonus)
                          toast.success(`+${c.amount + c.bonus} монет зачислено`, { style: toastStyle })
                        }}
                        className="mt-5 self-start rounded-xl px-5 py-2.5 text-xs font-semibold transition-all"
                        style={c.hot
                          ? { background: 'linear-gradient(135deg,#FF4D8D,#B94FFF)', color: '#fff', boxShadow: '0 4px 16px rgba(255,77,141,0.25)' }
                          : { background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.8)' }
                        }
                        whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                      >
                        {c.price} ₽
                      </motion.button>
                    </motion.div>
                  ))}
                </div>

                {/* usage strip */}
                <div className="rounded-2xl px-6 py-4 flex items-center gap-8"
                  style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <span className="text-xs text-white/25 uppercase tracking-widest flex-shrink-0">На что тратить</span>
                  <div className="flex gap-6 flex-wrap">
                    {['📸 Фото паки', '🎬 Видео паки', '👑 VIP Telegram', '🎰 Казино', '💌 Чаты'].map(item => (
                      <span key={item} className="text-xs text-white/45">{item}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* ────────── VIP ────────── */}
            {tab === 'vip' && (
              <motion.div key="vip"
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="flex gap-6"
              >
                {/* features col */}
                <div className="w-56 flex-shrink-0">
                  <div className="text-[11px] uppercase tracking-widest text-white/25 mb-4">Включено в VIP</div>
                  <div className="space-y-3">
                    {vipFeatures.map((f, i) => (
                      <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="flex items-center gap-2.5 text-sm text-white/60">
                        <Check size={13} className="text-green flex-shrink-0" strokeWidth={2.5} />
                        {f}
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* plan cards */}
                <div className="flex-1 grid grid-cols-3 gap-4">
                  {vipPlans.map((plan, i) => (
                    <motion.div
                      key={plan.id}
                      initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.07 }}
                      className="relative flex flex-col justify-between rounded-2xl overflow-hidden"
                      style={{
                        padding: '28px 22px',
                        minHeight: 220,
                        background: plan.popular ? 'rgba(245,200,66,0.05)' : 'rgba(255,255,255,0.02)',
                        border: plan.popular
                          ? '1px solid rgba(245,200,66,0.18)'
                          : '1px solid rgba(255,255,255,0.06)',
                      }}
                    >
                      {plan.popular && (
                        <div className="absolute top-0 inset-x-0 h-px"
                          style={{ background: 'linear-gradient(90deg, transparent, #F5C842, transparent)' }} />
                      )}

                      <div>
                        {plan.save && (
                          <div className="mb-3 text-[10px] font-semibold"
                            style={{ color: plan.popular ? '#F5C842' : '#3DFF8A' }}>
                            {plan.save}
                          </div>
                        )}
                        <div className="text-[11px] uppercase tracking-widest"
                          style={{ color: plan.popular ? 'rgba(245,200,66,0.6)' : 'rgba(255,255,255,0.3)' }}>
                          {plan.duration}
                        </div>
                        <div className="mt-3 flex items-baseline gap-1">
                          <span className="text-[42px] font-thin leading-none text-white tracking-tight tabular-nums">
                            {plan.price}
                          </span>
                          <span className="text-sm text-white/30 pb-1">₽</span>
                        </div>
                        <div className="mt-1 text-xs text-white/30">
                          {plan.perMonth} ₽ / мес
                        </div>
                      </div>

                      <motion.button
                        onClick={() => toast.success('VIP активирован 👑', { style: toastStyle })}
                        className="mt-5 self-start rounded-xl px-5 py-2.5 text-xs font-semibold transition-all"
                        style={plan.popular
                          ? { background: '#F5C842', color: '#07060D', boxShadow: '0 4px 16px rgba(245,200,66,0.2)' }
                          : { background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.8)' }
                        }
                        whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                      >
                        Купить VIP
                      </motion.button>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* ────────── DEALS ────────── */}
            {tab === 'deals' && (
              <motion.div key="deals"
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="space-y-3"
              >
                {deals.map((d, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                    className="flex items-center gap-6 rounded-2xl px-7 py-5"
                    style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}
                    whileHover={{ borderColor: 'rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.03)' }}
                  >
                    <span className="text-3xl flex-shrink-0">{d.emoji}</span>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3">
                        <span className="font-semibold text-sm text-white">{d.title}</span>
                        <span className="rounded-full px-2 py-0.5 text-[9px] font-bold"
                          style={{ background: 'rgba(61,255,138,0.12)', color: '#3DFF8A', border: '1px solid rgba(61,255,138,0.2)' }}>
                          {d.tag}
                        </span>
                      </div>
                      <div className="mt-0.5 text-xs text-white/40">{d.subtitle}</div>
                    </div>

                    <div className="flex items-baseline gap-2 flex-shrink-0">
                      <span className="text-xl font-light text-white tabular-nums">{d.price}</span>
                      <span className="text-xs text-white/25 line-through">{d.was}</span>
                    </div>

                    <motion.button
                      onClick={() => toast.success('Куплено! 🎁', { style: toastStyle })}
                      className="flex-shrink-0 rounded-xl px-5 py-2.5 text-xs font-semibold text-white"
                      style={{ background: 'rgba(255,77,141,0.12)', border: '1px solid rgba(255,77,141,0.2)', color: '#FF4D8D' }}
                      whileHover={{ scale: 1.04, background: 'rgba(255,77,141,0.18)' }}
                      whileTap={{ scale: 0.96 }}
                    >
                      Купить
                    </motion.button>
                  </motion.div>
                ))}
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
