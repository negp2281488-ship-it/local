import { create } from 'zustand'
import { Message, initialMessages, autoReplies, profiles } from '../data'

export type Screen = 'welcome' | 'discover' | 'chat' | 'swipe' | 'store' | 'roulette'

interface StoreState {
  screen: Screen
  balance: number
  messages: Record<string, Message[]>
  currentChat: string
  profileOverlay: string | null
  likedProfiles: string[]
  purchasedPacks: string[]
  streakDays: number
  lastClaimDate: string | null
  coinFlipBet: number
  scratchPurchased: boolean

  setScreen: (s: Screen) => void
  addBalance: (n: number) => void
  spendBalance: (n: number) => boolean
  setCurrentChat: (name: string) => void
  sendMessage: (text: string) => void
  openProfileOverlay: (name: string) => void
  closeProfileOverlay: () => void
  likeProfile: (name: string) => void
  buyPack: (profileName: string, packId: number, price: number) => boolean
  setCoinFlipBet: (n: number) => void
  claimStreak: () => void
}

let msgIdCounter = 100

function getAutoReply(name: string): string {
  const replies = autoReplies[name] ?? autoReplies['default']
  return replies[Math.floor(Math.random() * replies.length)]
}

export const useStore = create<StoreState>((set, get) => ({
  screen: 'welcome',
  balance: 500,
  messages: initialMessages,
  currentChat: 'Sophia',
  profileOverlay: null,
  likedProfiles: [],
  purchasedPacks: [],
  streakDays: 0,
  lastClaimDate: null,
  coinFlipBet: 50,
  scratchPurchased: false,

  setScreen: (screen) => set({ screen }),

  addBalance: (n) => set(s => ({ balance: s.balance + n })),

  spendBalance: (n) => {
    if (get().balance < n) return false
    set(s => ({ balance: s.balance - n }))
    return true
  },

  setCurrentChat: (name) => {
    set(s => {
      const msgs = s.messages[name] ?? []
      return {
        currentChat: name,
        messages: { ...s.messages, [name]: msgs },
      }
    })
  },

  sendMessage: (text) => {
    const { currentChat, messages } = get()
    const profile = profiles.find(p => p.name === currentChat)
    const now = new Date()
    const timeStr = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`

    const myMsg: Message = { id: String(++msgIdCounter), from: 'me', text, time: timeStr }
    const updated = [...(messages[currentChat] ?? []), myMsg]
    set(s => ({ messages: { ...s.messages, [currentChat]: updated } }))

    setTimeout(() => {
      const replyText = getAutoReply(currentChat)
      const replyMsg: Message = { id: String(++msgIdCounter), from: 'her', text: replyText, time: timeStr, }
      set(s => ({
        messages: {
          ...s.messages,
          [currentChat]: [...(s.messages[currentChat] ?? []), replyMsg],
        },
      }))
    }, 1400 + Math.random() * 1200)

    if (profile?.premium) {
      // premium profile message costs
    }
  },

  openProfileOverlay: (name) => set({ profileOverlay: name }),
  closeProfileOverlay: () => set({ profileOverlay: null }),

  likeProfile: (name) =>
    set(s => ({
      likedProfiles: s.likedProfiles.includes(name)
        ? s.likedProfiles
        : [...s.likedProfiles, name],
    })),

  buyPack: (profileName, packId, price) => {
    const key = `${profileName}-${packId}`
    if (get().purchasedPacks.includes(key)) return true
    if (!get().spendBalance(price)) return false
    set(s => ({ purchasedPacks: [...s.purchasedPacks, key] }))
    return true
  },

  setCoinFlipBet: (n) => set({ coinFlipBet: n }),

  claimStreak: () => {
    const today = new Date().toDateString()
    const { lastClaimDate, streakDays } = get()
    if (lastClaimDate === today) return
    const yesterday = new Date(Date.now() - 86400000).toDateString()
    const newStreak = lastClaimDate === yesterday ? streakDays + 1 : 1
    const reward = Math.min(10 + newStreak * 5, 100)
    set(s => ({
      streakDays: newStreak,
      lastClaimDate: today,
      balance: s.balance + reward,
    }))
  },
}))
