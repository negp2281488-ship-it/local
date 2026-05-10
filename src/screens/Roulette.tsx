import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Dices, Coins as CoinsIcon, Ticket, Flame, Trophy } from 'lucide-react'
import confetti from 'canvas-confetti'
import toast from 'react-hot-toast'
import { useStore } from '../store/useStore'

const tabs = [
  { id: 'wheel', label: 'Колесо', icon: Dices },
  { id: 'flip', label: 'Монетка', icon: CoinsIcon },
  { id: 'scratch', label: 'Царапалка', icon: Ticket },
  { id: 'streak', label: 'Стрик', icon: Flame },
]

const wheelSegments = [
  { label: '50',  coins: 50,  color: '#D4956A' },
  { label: '25',  coins: 25,  color: '#F5F1EA' },
  { label: '100', coins: 100, color: '#C9A86C' },
  { label: '0',   coins: 0,   color: '#EDE8E0' },
  { label: '200', coins: 200, color: '#D4956A' },
  { label: '10',  coins: 10,  color: '#F5F1EA' },
  { label: '75',  coins: 75,  color: '#C9A86C' },
  { label: '500', coins: 500, color: '#2D2A26' },
]

export default function Roulette() {
  const [tab, setTab] = useState('wheel')
  const { balance, addBalance, spendBalance, claimStreak, streakDays, lastClaimDate } = useStore()

  return (
    <div className="min-h-full bg-bg-cream pb-4">
      {/* Header */}
      <div className="px-4 pt-4 pb-2">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="font-serif text-2xl font-medium text-text-primary">Игры</h1>
            <p className="text-xs text-text-muted">Испытай удачу и выиграй монеты</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-bg-surface border border-black/5 shadow-soft">
            <CoinsIcon size={18} className="text-gold" />
            <span className="font-bold text-text-primary">{balance.toLocaleString()}</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {tabs.map(t => (
            <motion.button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 flex-shrink-0 rounded-xl px-4 py-2.5 text-sm font-medium transition-all ${
                tab === t.id
                  ? 'bg-primary text-white shadow-soft'
                  : 'bg-bg-surface text-text-muted border border-black/5 hover:border-primary/30'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <t.icon size={16} />
              {t.label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="px-4 pt-4">
        <AnimatePresence mode="wait">
          {tab === 'wheel' && <WheelPanel key="wheel" balance={balance} addBalance={addBalance} spendBalance={spendBalance} />}
          {tab === 'flip' && <CoinFlipPanel key="flip" balance={balance} addBalance={addBalance} spendBalance={spendBalance} />}
          {tab === 'scratch' && <ScratchPanel key="scratch" balance={balance} addBalance={addBalance} spendBalance={spendBalance} />}
          {tab === 'streak' && <StreakPanel key="streak" streakDays={streakDays} lastClaimDate={lastClaimDate} claimStreak={claimStreak} />}
        </AnimatePresence>
      </div>
    </div>
  )
}

/* WHEEL PANEL */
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
      ctx.strokeStyle = 'rgba(0,0,0,0.06)'
      ctx.lineWidth = 1
      ctx.stroke()

      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(start + step / 2)
      ctx.textAlign = 'right'
      ctx.fillStyle = seg.color === '#2D2A26' ? '#FFFFFF' : '#2D2A26'
      ctx.font = 'bold 14px Outfit, sans-serif'
      ctx.fillText(seg.label, r - 16, 5)
      ctx.restore()
    })

    // Center
    ctx.beginPath()
    ctx.arc(cx, cy, 30, 0, Math.PI * 2)
    ctx.fillStyle = '#FFFFFF'
    ctx.fill()
    ctx.strokeStyle = '#D4956A'
    ctx.lineWidth = 3
    ctx.stroke()
  }, [])

  useEffect(() => { drawWheel(0) }, [drawWheel])

  const spin = () => {
    if (spinning) return
    if (freeUsed) {
      if (balance < 100) { toast.error('Нужно 100 монет за спин'); return }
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
          toast.success(`+${won.coins} монет!`)
        } else {
          toast('Не повезло... попробуй ещё раз')
        }
      }
    }
    requestAnimationFrame(animate)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      className="flex flex-col items-center gap-6"
    >
      <div className="relative">
        {/* Pointer */}
        <div className="absolute top-1/2 -translate-y-1/2 -right-2 z-10">
          <div className="w-0 h-0 border-t-[10px] border-b-[10px] border-r-[16px] border-t-transparent border-b-transparent border-r-primary" />
        </div>
        <canvas 
          ref={canvasRef} 
          width={260} 
          height={260} 
          className="rounded-full shadow-soft-lg"
        />
      </div>

      {result && (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="card-premium px-6 py-3 text-center"
        >
          <div className={`text-2xl font-bold ${result.coins > 0 ? 'text-gold' : 'text-text-muted'}`}>
            {result.coins > 0 ? `+${result.coins} монет` : 'Не повезло'}
          </div>
        </motion.div>
      )}

      <motion.button
        onClick={spin}
        disabled={spinning}
        className="btn-primary px-10 py-4 text-base font-bold disabled:opacity-50"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
      >
        {spinning ? 'Крутится...' : freeUsed ? 'Крутить - 100 монет' : 'Бесплатный спин'}
      </motion.button>
      
      <p className="text-xs text-text-muted text-center">
        1 бесплатный спин в день, далее 100 монет за спин
      </p>
    </motion.div>
  )
}

/* COIN FLIP PANEL */
function CoinFlipPanel({ balance, addBalance, spendBalance }: { balance: number; addBalance: (n: number) => void; spendBalance: (n: number) => boolean }) {
  const [bet, setBet] = useState(50)
  const [side, setSide] = useState<'head' | 'tail'>('head')
  const [flipping, setFlipping] = useState(false)
  const [result, setResult] = useState<'win' | 'lose' | null>(null)

  const flip = () => {
    if (flipping) return
    if (balance < bet) { toast.error('Недостаточно монет'); return }
    spendBalance(bet)
    setFlipping(true)
    setResult(null)

    setTimeout(() => {
      const won = Math.random() > 0.5 === (side === 'head')
      if (won) {
        addBalance(bet * 2)
        confetti({ particleCount: 60, spread: 60, origin: { y: 0.5 } })
        toast.success(`+${bet} монет! Победа!`)
        setResult('win')
      } else {
        toast(`-${bet} монет. Проигрыш`)
        setResult('lose')
      }
      setFlipping(false)
    }, 1600)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      className="flex flex-col items-center gap-6 max-w-sm mx-auto"
    >
      <h3 className="font-serif text-xl text-text-primary">Орёл или Решка</h3>

      {/* Coin */}
      <motion.div
        className="flex h-28 w-28 items-center justify-center rounded-full text-5xl shadow-soft-lg"
        style={{ background: 'linear-gradient(135deg, #D4956A, #C9A86C)' }}
        animate={flipping ? { rotateY: [0, 180, 360, 540, 720] } : {}}
        transition={{ duration: 1.5, ease: 'easeInOut' }}
      >
        {side === 'head' ? '🌙' : '⭐'}
      </motion.div>

      {result && (
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          className={`text-lg font-bold ${result === 'win' ? 'text-online' : 'text-red-500'}`}
        >
          {result === 'win' ? `+${bet} монет! Победа!` : `-${bet} монет`}
        </motion.div>
      )}

      {/* Side choice */}
      <div className="flex gap-3 w-full">
        {(['head', 'tail'] as const).map(s => (
          <motion.button
            key={s}
            onClick={() => setSide(s)}
            className={`flex-1 rounded-xl py-3 text-sm font-medium transition-all ${
              side === s
                ? 'bg-primary text-white shadow-soft'
                : 'bg-bg-surface text-text-secondary border border-black/5'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {s === 'head' ? '🌙 Орёл' : '⭐ Решка'}
          </motion.button>
        ))}
      </div>

      {/* Bet amounts */}
      <div className="flex gap-2 flex-wrap justify-center">
        {[25, 50, 100, 200, 500].map(b => (
          <motion.button
            key={b}
            onClick={() => setBet(b)}
            className={`rounded-xl px-4 py-2 text-sm font-medium transition-all ${
              bet === b
                ? 'bg-gold/15 border border-gold/30 text-gold'
                : 'bg-bg-surface border border-black/5 text-text-secondary'
            }`}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            {b}
          </motion.button>
        ))}
      </div>

      <motion.button
        onClick={flip}
        disabled={flipping}
        className="w-full btn-primary py-4 text-base font-bold disabled:opacity-50"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {flipping ? 'Бросаем...' : `Бросить монету - ${bet} монет`}
      </motion.button>
      
      <p className="text-xs text-text-muted">Победа: x2 ставка</p>
    </motion.div>
  )
}

/* SCRATCH PANEL */
const SCRATCH_PRICE = 75
const scratchSymbols = ['💎', '⭐', '🌸', '🔥', '💫', '🎯']
const prizes: Record<string, number> = { '💎': 500, '⭐': 150, '🌸': 75 }

function ScratchPanel({ balance, addBalance, spendBalance }: { balance: number; addBalance: (n: number) => void; spendBalance: (n: number) => boolean }) {
  const [cells, setCells] = useState<string[]>([])
  const [revealed, setRevealed] = useState<boolean[]>([])
  const [bought, setBought] = useState(false)
  const [prize, setPrize] = useState<number | null>(null)

  const buy = () => {
    if (balance < SCRATCH_PRICE) { toast.error('Недостаточно монет'); return }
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
          toast.success(`Джекпот! +${won} монет!`)
        }
      }
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      className="flex flex-col items-center gap-6 max-w-sm mx-auto"
    >
      <h3 className="font-serif text-xl text-text-primary">Царапалка</h3>

      {!bought ? (
        <>
          <div className="card-premium p-6 w-full text-center">
            <div className="text-4xl mb-3">🎫</div>
            <div className="font-serif text-lg text-gradient-gold mb-1">VELVET CARD</div>
            <div className="text-sm text-text-secondary mb-4">Карта удачи</div>
            <div className="grid grid-cols-3 gap-3 mb-4">
              {Array(3).fill('?').map((_, i) => (
                <div key={i} className="h-14 rounded-xl flex items-center justify-center text-2xl font-bold text-text-muted bg-bg-elevated border border-black/5">
                  ?
                </div>
              ))}
            </div>
            <div className="text-xs text-text-muted">Открой 3 ячейки - 3 одинаковых = победа</div>
          </div>
          
          <div className="w-full card-premium p-4 space-y-2">
            {[['💎', '500', 'Джекпот'], ['⭐', '150', 'Большой приз'], ['🌸', '75', 'Приз']].map(([e, v, l]) => (
              <div key={l} className="flex items-center gap-3 text-sm">
                <span className="text-xl">{e}</span>
                <span className="flex-1 text-text-secondary">{l}</span>
                <span className="font-bold text-gold">{v} монет</span>
              </div>
            ))}
          </div>
          
          <motion.button
            onClick={buy}
            className="w-full btn-primary py-4 font-bold"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Купить карту - {SCRATCH_PRICE} монет
          </motion.button>
        </>
      ) : (
        <>
          {prize !== null && (
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="text-2xl font-bold text-gold"
            >
              +{prize} монет!
            </motion.div>
          )}
          
          <div className="grid grid-cols-3 gap-3">
            {cells.map((sym, i) => (
              <motion.button
                key={i}
                onClick={() => reveal(i)}
                className={`h-20 w-20 rounded-2xl flex items-center justify-center text-3xl transition-all ${
                  revealed[i]
                    ? 'bg-primary/10 border border-primary/20'
                    : 'bg-bg-surface border border-black/5 hover:border-primary/30'
                }`}
                whileHover={{ scale: revealed[i] ? 1 : 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {revealed[i] ? sym : '?'}
              </motion.button>
            ))}
          </div>
          
          <motion.button
            onClick={() => { setBought(false); setCells([]); setRevealed([]) }}
            className="btn-outline px-8 py-3"
          >
            Новая карта
          </motion.button>
        </>
      )}
    </motion.div>
  )
}

/* STREAK PANEL */
function StreakPanel({ streakDays, lastClaimDate, claimStreak }: { streakDays: number; lastClaimDate: string | null; claimStreak: () => void }) {
  const today = new Date().toDateString()
  const canClaim = lastClaimDate !== today
  const reward = Math.min(10 + streakDays * 5, 100)

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      className="flex flex-col items-center gap-6 max-w-sm mx-auto"
    >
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
            <div
              key={i}
              className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg transition-all ${
                active
                  ? 'bg-primary/15 border border-primary/30'
                  : 'bg-bg-surface border border-black/5'
              }`}
            >
              {active ? '🔥' : '○'}
            </div>
          )
        })}
      </div>

      <div className="w-full card-premium p-4 text-center">
        <div className="text-sm text-text-secondary mb-1">Ежедневный бонус</div>
        <div className="text-2xl font-bold text-gold">+{reward} монет</div>
        <div className="text-xs text-text-muted mt-1">Чем дольше стрик - тем больше монет</div>
      </div>

      <motion.button
        onClick={() => {
          if (canClaim) {
            claimStreak()
            toast.success(`+${reward} монет! Стрик продолжается!`)
          }
        }}
        disabled={!canClaim}
        className={`w-full py-4 rounded-xl font-bold transition-all ${
          canClaim
            ? 'btn-primary'
            : 'bg-bg-elevated text-text-muted'
        }`}
        whileHover={{ scale: canClaim ? 1.02 : 1 }}
        whileTap={{ scale: canClaim ? 0.98 : 1 }}
      >
        {canClaim ? `Забрать +${reward} монет` : 'Уже забрал сегодня'}
      </motion.button>
      
      <p className="text-xs text-text-muted text-center">
        Заходи каждый день и не сбрасывай стрик!
      </p>
    </motion.div>
  )
}
