import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import toast from 'react-hot-toast'
import { useStore } from '../store/useStore'

const toastStyle = {
  background: '#151222', color: '#EDE9F5',
  border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', fontSize: '14px',
}

const tabs = ['Колесо', 'Монетка', 'Царапалка', 'Стрик']

const wheelSegments = [
  { label: '50🪙',  coins: 50,  color: '#FF4D8D' },
  { label: '25🪙',  coins: 25,  color: '#1C1830' },
  { label: '100🪙', coins: 100, color: '#B94FFF' },
  { label: '0',     coins: 0,   color: '#0F0D1C' },
  { label: '200🪙', coins: 200, color: '#F5C842' },
  { label: '10🪙',  coins: 10,  color: '#1C1830' },
  { label: '75🪙',  coins: 75,  color: '#FF4D8D' },
  { label: '500🪙', coins: 500, color: '#B94FFF' },
]

export default function Roulette() {
  const [tab, setTab] = useState('Колесо')
  const { balance, addBalance, spendBalance, claimStreak, streakDays, lastClaimDate } = useStore()

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-bg-deep">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-96 w-96 rounded-full opacity-8"
          style={{ background: '#B94FFF', filter: 'blur(120px)' }} />
      </div>

      <div className="relative z-10 flex h-full flex-col">
        {/* Header */}
        <div className="flex-shrink-0 px-6 pt-6 pb-4">
          <div className="flex items-end justify-between mb-5">
            <div>
              <h1 className="font-serif text-3xl font-light text-gradient-white">Казино</h1>
              <p className="mt-1 text-sm text-text-secondary">Испытай удачу и выиграй монеты</p>
            </div>
            <div className="flex items-center gap-2 rounded-2xl px-4 py-2.5 glass-card">
              <span className="text-lg">🪙</span>
              <span className="font-bold text-gold">{balance}</span>
            </div>
          </div>
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {tabs.map(t => (
              <motion.button
                key={t} onClick={() => setTab(t)}
                className="flex-shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all"
                style={tab === t
                  ? { background: 'linear-gradient(135deg,#FF4D8D,#B94FFF)', color: '#fff', boxShadow: '0 4px 16px rgba(255,77,141,0.3)' }
                  : { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.07)', color: '#9B93B8' }
                }
                whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
              >{t}</motion.button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar px-6 pb-6">
          <AnimatePresence mode="wait">
            {tab === 'Колесо' && <WheelPanel key="wheel" balance={balance} addBalance={addBalance} spendBalance={spendBalance} />}
            {tab === 'Монетка' && <CoinFlipPanel key="flip" balance={balance} addBalance={addBalance} spendBalance={spendBalance} />}
            {tab === 'Царапалка' && <ScratchPanel key="scratch" balance={balance} addBalance={addBalance} spendBalance={spendBalance} />}
            {tab === 'Стрик' && <StreakPanel key="streak" streakDays={streakDays} lastClaimDate={lastClaimDate} claimStreak={claimStreak} />}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

/* ─── WHEEL ─────────────────────────────────── */
function WheelPanel({ balance, addBalance, spendBalance }: { balance: number; addBalance: (n: number) => void; spendBalance: (n: number) => boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [spinning, setSpinning] = useState(false)
  const [result, setResult] = useState<typeof wheelSegments[0] | null>(null)
  const [freeUsed, setFreeUsed] = useState(false)
  const angleRef = useRef(0)

  const drawWheel = useCallback((angle: number) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    const cx = canvas.width / 2, cy = canvas.height / 2, r = cx - 10
    const step = (Math.PI * 2) / wheelSegments.length

    ctx.clearRect(0, 0, canvas.width, canvas.height)
    wheelSegments.forEach((seg, i) => {
      const start = angle + i * step
      const end = start + step
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.arc(cx, cy, r, start, end)
      ctx.closePath()
      ctx.fillStyle = seg.color
      ctx.fill()
      ctx.strokeStyle = 'rgba(255,255,255,0.06)'
      ctx.lineWidth = 1
      ctx.stroke()

      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(start + step / 2)
      ctx.textAlign = 'right'
      ctx.fillStyle = '#EDE9F5'
      ctx.font = 'bold 13px Outfit, sans-serif'
      ctx.fillText(seg.label, r - 12, 5)
      ctx.restore()
    })

    // Center
    ctx.beginPath()
    ctx.arc(cx, cy, 28, 0, Math.PI * 2)
    ctx.fillStyle = '#07060D'
    ctx.fill()
    ctx.strokeStyle = 'rgba(255,77,141,0.3)'
    ctx.lineWidth = 2
    ctx.stroke()
  }, [])

  useEffect(() => { drawWheel(0) }, [drawWheel])

  const spin = () => {
    if (spinning) return
    if (freeUsed) {
      if (balance < 100) { toast.error('Нужно 100🪙 за спин', { style: toastStyle }); return }
      spendBalance(100)
    }
    setFreeUsed(true)
    setResult(null)
    setSpinning(true)

    const extra = 5 * Math.PI * 2 + Math.random() * Math.PI * 2
    const duration = 3500
    const start = Date.now()
    const startAngle = angleRef.current

    const animate = () => {
      const elapsed = Date.now() - start
      const progress = Math.min(elapsed / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 4)
      const current = startAngle + extra * ease
      angleRef.current = current
      drawWheel(current)
      if (progress < 1) { requestAnimationFrame(animate) }
      else {
        setSpinning(false)
        const step = (Math.PI * 2) / wheelSegments.length
        const normalised = ((current % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)
        const idx = Math.floor(((Math.PI * 2 - normalised) / step) % wheelSegments.length)
        const won = wheelSegments[(idx + wheelSegments.length) % wheelSegments.length]
        setResult(won)
        if (won.coins > 0) {
          addBalance(won.coins)
          confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } })
          toast.success(`+${won.coins} монет! 🎉`, { style: toastStyle })
        } else {
          toast('Не повезло... попробуй ещё раз 🎯', { style: toastStyle })
        }
      }
    }
    requestAnimationFrame(animate)
  }

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
      className="flex flex-col items-center gap-6">
      <div className="relative">
        {/* Pointer */}
        <div className="absolute top-1/2 -translate-y-1/2 -right-3 z-10">
          <div className="h-0 w-0 border-t-[10px] border-b-[10px] border-r-[18px] border-t-transparent border-b-transparent border-r-primary" />
        </div>
        <canvas ref={canvasRef} width={280} height={280} className="rounded-full"
          style={{ boxShadow: '0 0 60px rgba(185,79,255,0.2), 0 0 30px rgba(255,77,141,0.1)' }} />
      </div>

      {result && (
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          className="rounded-2xl px-6 py-3 text-center glass-card">
          <div className="text-2xl font-bold" style={{ color: result.coins > 0 ? '#F5C842' : '#5C5478' }}>
            {result.coins > 0 ? `+${result.coins} 🪙` : 'Не повезло'}
          </div>
        </motion.div>
      )}

      <motion.button
        onClick={spin}
        disabled={spinning}
        className="rounded-2xl px-10 py-4 text-base font-bold disabled:opacity-50 transition-all"
        style={{ background: 'linear-gradient(135deg,#FF4D8D,#B94FFF)', boxShadow: '0 8px 32px rgba(255,77,141,0.35)', color: '#fff' }}
        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
      >
        {spinning ? 'Крутится...' : freeUsed ? 'Крутить · 100🪙' : '🎁 Бесплатный спин'}
      </motion.button>
      <p className="text-xs text-text-muted">1 бесплатный спин в день · Далее 100🪙 за спин</p>
    </motion.div>
  )
}

/* ─── COIN FLIP ──────────────────────────────── */
function CoinFlipPanel({ balance, addBalance, spendBalance }: { balance: number; addBalance: (n: number) => void; spendBalance: (n: number) => boolean }) {
  const [bet, setBet] = useState(50)
  const [side, setSide] = useState<'head' | 'tail'>('head')
  const [flipping, setFlipping] = useState(false)
  const [result, setResult] = useState<'win' | 'lose' | null>(null)

  const flip = () => {
    if (flipping) return
    if (balance < bet) { toast.error('Недостаточно монет', { style: toastStyle }); return }
    spendBalance(bet)
    setFlipping(true)
    setResult(null)

    setTimeout(() => {
      const won = Math.random() > 0.5 === (side === 'head')
      if (won) {
        addBalance(bet * 2)
        confetti({ particleCount: 60, spread: 60, origin: { y: 0.5 } })
        toast.success(`+${bet} 🪙 Победа!`, { style: toastStyle })
        setResult('win')
      } else {
        toast(`-${bet} 🪙 Проигрыш`, { style: toastStyle })
        setResult('lose')
      }
      setFlipping(false)
    }, 1600)
  }

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
      className="flex flex-col items-center gap-6 max-w-sm mx-auto">
      <h3 className="font-serif text-2xl text-gradient-white">Орёл или Решка</h3>

      {/* Coin */}
      <motion.div
        className="flex h-28 w-28 items-center justify-center rounded-full text-5xl"
        style={{ background: 'linear-gradient(135deg,#F5C842,#FF9A00)', boxShadow: '0 8px 40px rgba(245,200,66,0.3)' }}
        animate={flipping ? { rotateY: [0, 180, 360, 540, 720] } : {}}
        transition={{ duration: 1.5, ease: 'easeInOut' }}
      >
        {side === 'head' ? '🌙' : '⭐'}
      </motion.div>

      {result && (
        <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }}
          className="text-xl font-bold" style={{ color: result === 'win' ? '#3DFF8A' : '#FF4D8D' }}>
          {result === 'win' ? `+${bet} 🪙 Победа! 🎉` : `-${bet} 🪙 Не повезло`}
        </motion.div>
      )}

      {/* Side choice */}
      <div className="flex gap-3 w-full">
        {(['head', 'tail'] as const).map(s => (
          <motion.button key={s} onClick={() => setSide(s)}
            className="flex-1 rounded-2xl py-3 text-sm font-semibold transition-all"
            style={side === s
              ? { background: 'linear-gradient(135deg,#FF4D8D,#B94FFF)', color: '#fff', boxShadow: '0 4px 16px rgba(255,77,141,0.3)' }
              : { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: '#9B93B8' }
            }
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
            {s === 'head' ? '🌙 Орёл' : '⭐ Решка'}
          </motion.button>
        ))}
      </div>

      {/* Bet */}
      <div className="flex gap-2 flex-wrap justify-center">
        {[25, 50, 100, 200, 500].map(b => (
          <motion.button key={b} onClick={() => setBet(b)}
            className="rounded-xl px-3 py-1.5 text-xs font-semibold transition-all"
            style={bet === b
              ? { background: 'rgba(245,200,66,0.15)', border: '1px solid rgba(245,200,66,0.35)', color: '#F5C842' }
              : { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', color: '#9B93B8' }
            }
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            {b}🪙
          </motion.button>
        ))}
      </div>

      <motion.button
        onClick={flip} disabled={flipping}
        className="w-full rounded-2xl py-4 text-base font-bold disabled:opacity-50"
        style={{ background: 'linear-gradient(135deg,#F5C842,#FF9A00)', color: '#07060D', boxShadow: '0 8px 24px rgba(245,200,66,0.3)' }}
        whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        {flipping ? 'Бросаем...' : `Бросить монету · ${bet}🪙`}
      </motion.button>
      <p className="text-xs text-text-muted">Победа: ×2 ставка</p>
    </motion.div>
  )
}

/* ─── SCRATCH ────────────────────────────────── */
const SCRATCH_PRICE = 75
const scratchSymbols = ['💎', '⭐', '🌸', '🔥', '💫', '🎯']
const prizes: Record<string, number> = { '💎': 500, '⭐': 150, '🌸': 75 }

function ScratchPanel({ balance, addBalance, spendBalance }: { balance: number; addBalance: (n: number) => void; spendBalance: (n: number) => boolean }) {
  const [cells, setCells] = useState<string[]>([])
  const [revealed, setRevealed] = useState<boolean[]>([])
  const [bought, setBought] = useState(false)
  const [prize, setPrize] = useState<number | null>(null)

  const buy = () => {
    if (balance < SCRATCH_PRICE) { toast.error('Недостаточно монет', { style: toastStyle }); return }
    spendBalance(SCRATCH_PRICE)
    const newCells = Array.from({ length: 9 }, () => scratchSymbols[Math.floor(Math.random() * scratchSymbols.length)])
    setCells(newCells)
    setRevealed(Array(9).fill(false))
    setBought(true)
    setPrize(null)
  }

  const reveal = (i: number) => {
    if (!bought || revealed[i]) return
    const next = [...revealed]
    next[i] = true
    setRevealed(next)

    if (next.filter(Boolean).length === 3) {
      const first3 = [cells[0], cells[1], cells[2]].filter((_, idx) => next[idx])
      if (first3.length === 3 && first3[0] === first3[1] && first3[1] === first3[2]) {
        const won = prizes[first3[0]] ?? 0
        if (won) {
          addBalance(won)
          confetti({ particleCount: 100, spread: 80, origin: { y: 0.5 } })
          setPrize(won)
          toast.success(`Джекпот! +${won}🪙`, { style: toastStyle })
        }
      }
    }
  }

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
      className="flex flex-col items-center gap-6 max-w-sm mx-auto">
      <h3 className="font-serif text-2xl text-gradient-white">Царапалка</h3>

      {!bought ? (
        <>
          <div className="rounded-2xl p-6 glass-card w-full text-center">
            <div className="text-4xl mb-3">🎫</div>
            <div className="font-serif text-lg text-gradient-gold mb-1">✦ VELVET ✦</div>
            <div className="text-sm text-text-secondary mb-4">Карта удачи</div>
            <div className="grid grid-cols-3 gap-3 mb-4">
              {Array(3).fill('?').map((_, i) => (
                <div key={i} className="h-14 rounded-xl flex items-center justify-center text-2xl font-bold text-text-muted glass border border-white/5">?</div>
              ))}
            </div>
            <div className="text-xs text-text-muted">Открой 3 ячейки · 3 одинаковых = победа</div>
          </div>
          <div className="w-full space-y-2 glass-card rounded-2xl p-4">
            {[['💎', '500🪙', 'Джекпот'], ['⭐', '150🪙', 'Большой приз'], ['🌸', '75🪙', 'Приз']].map(([e, v, l]) => (
              <div key={l} className="flex items-center gap-3 text-sm">
                <span className="text-xl">{e}</span>
                <span className="flex-1 text-text-secondary">{l}</span>
                <span className="font-bold text-gold">{v}</span>
              </div>
            ))}
          </div>
          <motion.button onClick={buy}
            className="w-full rounded-2xl py-4 font-bold"
            style={{ background: 'linear-gradient(135deg,#FF4D8D,#B94FFF)', color: '#fff', boxShadow: '0 8px 24px rgba(255,77,141,0.3)' }}
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            Купить карту · {SCRATCH_PRICE}🪙
          </motion.button>
        </>
      ) : (
        <>
          {prize !== null && (
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }}
              className="text-2xl font-bold text-gold">+{prize}🪙 🎉</motion.div>
          )}
          <div className="grid grid-cols-3 gap-3">
            {cells.map((sym, i) => (
              <motion.button key={i} onClick={() => reveal(i)}
                className="h-20 w-20 rounded-2xl flex items-center justify-center text-3xl transition-all"
                style={revealed[i]
                  ? { background: 'rgba(255,77,141,0.1)', border: '1px solid rgba(255,77,141,0.2)' }
                  : { background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }
                }
                whileHover={{ scale: revealed[i] ? 1 : 1.06 }}
                whileTap={{ scale: 0.95 }}>
                {revealed[i] ? sym : '?'}
              </motion.button>
            ))}
          </div>
          <motion.button onClick={() => { setBought(false); setCells([]); setRevealed([]) }}
            className="btn-ghost text-sm px-8 py-3">
            Новая карта
          </motion.button>
        </>
      )}
    </motion.div>
  )
}

/* ─── STREAK ─────────────────────────────────── */
function StreakPanel({ streakDays, lastClaimDate, claimStreak }: { streakDays: number; lastClaimDate: string | null; claimStreak: () => void }) {
  const today = new Date().toDateString()
  const canClaim = lastClaimDate !== today
  const reward = Math.min(10 + streakDays * 5, 100)

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
      className="flex flex-col items-center gap-6 max-w-sm mx-auto">
      <div className="text-center">
        <div className="text-6xl mb-2">🔥</div>
        <div className="font-serif text-5xl font-bold text-gradient-gold">{streakDays}</div>
        <div className="text-sm text-text-secondary mt-1">дней подряд</div>
      </div>

      {/* Days grid */}
      <div className="grid grid-cols-7 gap-2">
        {Array.from({ length: 7 }, (_, i) => {
          const active = i < (streakDays % 7)
          return (
            <div key={i} className="flex h-10 w-10 items-center justify-center rounded-xl text-lg transition-all"
              style={active
                ? { background: 'rgba(255,77,141,0.15)', border: '1px solid rgba(255,77,141,0.3)' }
                : { background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }
              }>
              {active ? '🔥' : '○'}
            </div>
          )
        })}
      </div>

      <div className="w-full glass-card rounded-2xl p-4 text-center">
        <div className="text-sm text-text-secondary mb-1">Ежедневный бонус</div>
        <div className="text-2xl font-bold text-gold">+{reward} 🪙</div>
        <div className="text-xs text-text-muted mt-1">Чем дольше стрик — тем больше монет</div>
      </div>

      <motion.button
        onClick={() => { if (canClaim) { claimStreak(); toast.success(`+${reward}🪙 Стрик продолжается! 🔥`, { style: toastStyle }) } }}
        disabled={!canClaim}
        className="w-full rounded-2xl py-4 font-bold disabled:opacity-40 transition-all"
        style={{ background: canClaim ? 'linear-gradient(135deg,#FF4D8D,#B94FFF)' : 'rgba(255,255,255,0.05)', color: '#fff', boxShadow: canClaim ? '0 8px 24px rgba(255,77,141,0.3)' : 'none' }}
        whileHover={{ scale: canClaim ? 1.02 : 1 }} whileTap={{ scale: canClaim ? 0.98 : 1 }}>
        {canClaim ? `Забрать +${reward}🪙` : '✓ Уже забрал сегодня'}
      </motion.button>
      <p className="text-xs text-text-muted text-center">Заходи каждый день и не сбрасывай стрик!</p>
    </motion.div>
  )
}
