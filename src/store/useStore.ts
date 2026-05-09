import { create } from 'zustand'
import { api, clearSession, getStoredSession, saveSession, type PersonaListItem, type UserResponse } from '../lib/api'
import { Conversation, Message, Profile, autoReplies, conversations as fallbackConversations, initialMessages, profiles as fallbackProfiles } from '../data'

export type Screen = 'welcome' | 'discover' | 'chat' | 'swipe' | 'store' | 'roulette'
type LoadStatus = 'idle' | 'loading' | 'ready' | 'error'
type AuthMode = 'login' | 'register'
const protectedScreens: Screen[] = ['chat', 'swipe', 'store', 'roulette']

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
  profiles: Profile[]
  conversations: Conversation[]
  profileStatus: LoadStatus
  profileError: string | null
  authStatus: LoadStatus
  authError: string | null
  authMode: AuthMode
  authPanelOpen: boolean
  token: string | null
  refreshToken: string | null
  user: UserResponse | null
  chatSessions: Record<string, string>
  sendingChats: string[]

  setScreen: (s: Screen) => void
  addBalance: (n: number) => void
  spendBalance: (n: number) => boolean
  setCurrentChat: (name: string) => void
  sendMessage: (text: string) => Promise<void>
  openProfileOverlay: (name: string) => void
  closeProfileOverlay: () => void
  likeProfile: (name: string) => void
  buyPack: (profileName: string, packId: number, price: number) => boolean
  setCoinFlipBet: (n: number) => void
  claimStreak: () => void
  initializeAuth: () => Promise<void>
  login: (email: string, password: string) => Promise<boolean>
  register: (payload: { email: string; password: string; firstName: string; lastName: string }) => Promise<boolean>
  logout: () => void
  setAuthMode: (mode: AuthMode) => void
  openAuth: (mode?: AuthMode) => void
  closeAuth: () => void
  loadPersonas: () => Promise<void>
  loadBalance: () => Promise<void>
  loadChat: (name: string) => Promise<void>
}

let msgIdCounter = 100

const profileGradients = [
  'linear-gradient(160deg,#2e0f1a,#5a1040)',
  'linear-gradient(160deg,#0f1a2e,#102050)',
  'linear-gradient(160deg,#2e1f0f,#503010)',
  'linear-gradient(160deg,#0f2e1a,#105025)',
  'linear-gradient(160deg,#1a0f2e,#301060)',
  'linear-gradient(160deg,#2e1a0f,#602010)',
]

const profileEmoji = ['🌸', '✨', '💫', '🌙', '🦋', '🌺']

function getAutoReply(name: string): string {
  const replies = autoReplies[name] ?? autoReplies.default
  return replies[Math.floor(Math.random() * replies.length)]
}

function timeNow() {
  const now = new Date()
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
}

function formatMessageTime(value?: string) {
  if (!value) return timeNow()
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return timeNow()
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
}

function stableNumber(value: string, min: number, max: number) {
  const sum = Array.from(value).reduce((acc, char) => acc + char.charCodeAt(0), 0)
  return min + (sum % (max - min + 1))
}

function friendlyAuthError(error: unknown, fallback: string) {
  const message = error instanceof Error ? error.message : fallback
  if (/already exists/i.test(message)) return 'Этот email уже зарегистрирован. Войдите или используйте другой email.'
  if (/invalid/i.test(message) && /token/i.test(message)) return 'Сессия регистрации не подтвердилась. Попробуйте войти с этим email.'
  if (/unauthorized|incorrect|invalid|wrong/i.test(message)) return 'Неверный email или пароль.'
  return message
}

function mapPersona(persona: PersonaListItem, index: number): Profile {
  const fallback = fallbackProfiles.find(p => p.name === persona.name) ?? fallbackProfiles[index % fallbackProfiles.length]
  const tags = persona.interests?.length ? persona.interests : fallback?.tags ?? []

  return {
    publicId: persona.public_id,
    name: persona.name,
    age: persona.age ?? fallback?.age ?? stableNumber(persona.public_id, 21, 29),
    city: persona.location ?? fallback?.city ?? '',
    emoji: fallback?.emoji ?? profileEmoji[index % profileEmoji.length],
    photo: persona.primary_photo ?? fallback?.photo ?? '',
    grad: fallback?.grad ?? profileGradients[index % profileGradients.length],
    tags,
    online: persona.is_online,
    premium: persona.is_vip,
    fans: fallback?.fans ?? stableNumber(persona.public_id, 700, 4200),
    bio: persona.description ?? fallback?.bio ?? '',
    packs: fallback?.packs ?? [],
    telegram: fallback?.telegram,
  }
}

function buildConversations(profiles: Profile[], messages: Record<string, Message[]>): Conversation[] {
  if (!profiles.length) return fallbackConversations

  return profiles.map(profile => {
    const chatMessages = messages[profile.name] ?? []
    const last = chatMessages[chatMessages.length - 1]
    return {
      name: profile.name,
      emoji: profile.emoji,
      preview: last?.text ?? profile.bio ?? 'Start a conversation',
      time: last?.time ?? 'now',
      unread: 0,
      online: profile.online,
    }
  })
}

const stored = typeof window !== 'undefined' ? getStoredSession() : { token: null, refresh: null }

export const useStore = create<StoreState>((set, get) => ({
  screen: 'welcome',
  balance: stored.token ? 0 : 500,
  messages: initialMessages,
  currentChat: fallbackProfiles[0]?.name ?? '',
  profileOverlay: null,
  likedProfiles: [],
  purchasedPacks: [],
  streakDays: 0,
  lastClaimDate: null,
  coinFlipBet: 50,
  scratchPurchased: false,
  profiles: fallbackProfiles,
  conversations: fallbackConversations,
  profileStatus: 'idle',
  profileError: null,
  authStatus: stored.token ? 'loading' : 'idle',
  authError: null,
  authMode: 'login',
  authPanelOpen: false,
  token: stored.token,
  refreshToken: stored.refresh,
  user: null,
  chatSessions: {},
  sendingChats: [],

  setScreen: (screen) => {
    if (!get().token && protectedScreens.includes(screen)) {
      set({ screen: 'welcome', authPanelOpen: true, authMode: 'login', authError: null })
      return
    }
    set({ screen })
  },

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
    void get().loadChat(name)
  },

  sendMessage: async (text) => {
    const { currentChat, messages, profiles, token } = get()
    const profile = profiles.find(p => p.name === currentChat)
    const sentAt = timeNow()
    const myMsg: Message = { id: String(++msgIdCounter), from: 'me', text, time: sentAt }

    set(s => ({
      messages: { ...s.messages, [currentChat]: [...(messages[currentChat] ?? []), myMsg] },
      conversations: buildConversations(s.profiles, {
        ...s.messages,
        [currentChat]: [...(s.messages[currentChat] ?? []), myMsg],
      }),
      sendingChats: s.sendingChats.includes(currentChat) ? s.sendingChats : [...s.sendingChats, currentChat],
    }))

    if (!token || !profile?.publicId) {
      window.setTimeout(() => {
        const replyMsg: Message = { id: String(++msgIdCounter), from: 'her', text: getAutoReply(currentChat), time: sentAt }
        set(s => ({
          messages: {
            ...s.messages,
            [currentChat]: [...(s.messages[currentChat] ?? []), replyMsg],
          },
          conversations: buildConversations(s.profiles, {
            ...s.messages,
            [currentChat]: [...(s.messages[currentChat] ?? []), replyMsg],
          }),
          sendingChats: s.sendingChats.filter(name => name !== currentChat),
        }))
      }, 1400 + Math.random() * 1200)
      return
    }

    try {
      const response = await api.chat(profile.publicId, text, get().chatSessions[currentChat])
      const replyMsg: Message = { id: String(++msgIdCounter), from: 'her', text: response.content, time: timeNow() }

      set(s => ({
        chatSessions: { ...s.chatSessions, [currentChat]: response.session_id },
        messages: {
          ...s.messages,
          [currentChat]: [...(s.messages[currentChat] ?? []), replyMsg],
        },
        conversations: buildConversations(s.profiles, {
          ...s.messages,
          [currentChat]: [...(s.messages[currentChat] ?? []), replyMsg],
        }),
      }))
      void get().loadBalance()
    } catch (error) {
      const errorText = error instanceof Error ? error.message : 'Message failed'
      const replyMsg: Message = { id: String(++msgIdCounter), from: 'her', text: errorText, time: timeNow() }
      set(s => ({
        messages: {
          ...s.messages,
          [currentChat]: [...(s.messages[currentChat] ?? []), replyMsg],
        },
      }))
    } finally {
      set(s => ({ sendingChats: s.sendingChats.filter(name => name !== currentChat) }))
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

  initializeAuth: async () => {
    if (!get().token) return
    set({ authStatus: 'loading', authError: null })
    try {
      const user = await api.me()
      const session = getStoredSession()
      set({ user, token: session.token, refreshToken: session.refresh, authStatus: 'ready' })
      await get().loadPersonas()
      await get().loadBalance()
    } catch (error) {
      clearSession()
      set({
        token: null,
        refreshToken: null,
        user: null,
        authStatus: 'error',
        authError: friendlyAuthError(error, 'Session expired'),
        balance: 500,
        profiles: fallbackProfiles,
        conversations: fallbackConversations,
      })
    }
  },

  login: async (email, password) => {
    set({ authStatus: 'loading', authError: null })
    try {
      const session = await api.login(email, password)
      saveSession(session)
      const user = await api.me()
      set({ token: session.token, refreshToken: session.refresh, user, authStatus: 'ready', authError: null, authPanelOpen: false })
      await get().loadPersonas()
      await get().loadBalance()
      return true
    } catch (error) {
      set({ authStatus: 'error', authError: friendlyAuthError(error, 'Login failed'), authPanelOpen: true })
      return false
    }
  },

  register: async ({ email, password, firstName, lastName }) => {
    set({ authStatus: 'loading', authError: null })
    try {
      const session = await api.register({ email, password, first_name: firstName, last_name: lastName })
      saveSession(session)
      let user: UserResponse
      try {
        user = await api.me()
      } catch {
        try {
          const loginSession = await api.login(email, password)
          saveSession(loginSession)
          user = await api.me()
          set({ token: loginSession.token, refreshToken: loginSession.refresh })
        } catch {
          clearSession()
          set({
            token: null,
            refreshToken: null,
            user: null,
            authStatus: 'error',
            authMode: 'login',
            authPanelOpen: true,
            authError: 'Аккаунт создан. Если вход не выполнен автоматически, подтвердите email или войдите с этим паролем.',
          })
          return false
        }
      }
      const storedSession = getStoredSession()
      set({ token: storedSession.token, refreshToken: storedSession.refresh, user, authStatus: 'ready', authError: null, authPanelOpen: false })
      await get().loadPersonas()
      await get().loadBalance()
      return true
    } catch (error) {
      set({ authStatus: 'error', authError: friendlyAuthError(error, 'Registration failed'), authPanelOpen: true })
      return false
    }
  },

  logout: () => {
    clearSession()
    set({
      screen: 'welcome',
      token: null,
      refreshToken: null,
      user: null,
      authStatus: 'idle',
      authError: null,
      authPanelOpen: false,
      balance: 500,
      profiles: fallbackProfiles,
      conversations: fallbackConversations,
      messages: initialMessages,
      currentChat: fallbackProfiles[0]?.name ?? '',
      chatSessions: {},
    })
  },

  setAuthMode: (authMode) => set({ authMode, authError: null }),
  openAuth: (mode = 'login') => set({ authPanelOpen: true, authMode: mode, authError: null }),
  closeAuth: () => set({ authPanelOpen: false, authError: null }),

  loadPersonas: async () => {
    if (!get().token) return
    set({ profileStatus: 'loading', profileError: null })
    try {
      const personas = await api.personas()
      const profiles = personas.map(mapPersona)
      set(s => ({
        profiles: profiles.length ? profiles : fallbackProfiles,
        currentChat: profiles[0]?.name ?? s.currentChat,
        conversations: buildConversations(profiles.length ? profiles : fallbackProfiles, s.messages),
        profileStatus: 'ready',
      }))
    } catch (error) {
      set({
        profileStatus: 'error',
        profileError: error instanceof Error ? error.message : 'Could not load personas',
        profiles: fallbackProfiles,
        conversations: fallbackConversations,
      })
    }
  },

  loadBalance: async () => {
    if (!get().token) return
    try {
      const credits = await api.credits()
      set({ balance: credits.balance })
    } catch {
      // Keep the last known balance. Store/game actions can still run locally.
    }
  },

  loadChat: async (name) => {
    const { token, profiles } = get()
    const profile = profiles.find(p => p.name === name)
    if (!token || !profile?.publicId) return
    if ((get().messages[name] ?? []).length > 0 && get().chatSessions[name]) return

    try {
      const sessions = await api.chatSessions(profile.publicId)
      const latest = sessions.sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())[0]
      if (!latest) return
      const detail = await api.chatSession(profile.publicId, latest.session_id)
      const messages = detail.messages.map((message, index): Message => ({
        id: `${latest.session_id}-${index}`,
        from: message.role === 'user' ? 'me' : 'her',
        text: message.content,
        time: formatMessageTime(message.created_at),
      }))
      set(s => ({
        chatSessions: { ...s.chatSessions, [name]: latest.session_id },
        messages: { ...s.messages, [name]: messages },
        conversations: buildConversations(s.profiles, { ...s.messages, [name]: messages }),
      }))
    } catch {
      // Historical chat is optional; a fresh send will create a new session.
    }
  },
}))
