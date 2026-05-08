const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? 'https://api.velvet-only.fun').replace(/\/$/, '')

const TOKEN_KEY = 'velvet.accessToken'
const REFRESH_KEY = 'velvet.refreshToken'

export interface TokenResponse {
  token: string
  refresh: string
}

export interface TokenRefreshResponse {
  token: string
}

export interface UserResponse {
  email: string
  first_name: string
  last_name: string
}

export interface PersonaListItem {
  public_id: string
  name: string
  age: number | null
  description: string | null
  location: string | null
  is_available: boolean
  is_vip: boolean
  is_online: boolean
  gender: string | null
  interests: string[]
  primary_photo: string | null
  created_at: string
}

export interface PersonaPhotoItem {
  id: number
  url: string
  is_primary: boolean
}

export interface PersonaResponse extends PersonaListItem {
  tg_contacts: string | null
  external_username: string | null
  external_avatar_url: string | null
  external_status: string | null
  external_category: string | null
  photos: PersonaPhotoItem[]
  updated_at: string
}

export interface ContentOfferPreview {
  offer_id: string
  media_type: 'photo' | 'video' | string
  credit_cost: number
  message: string
  expires_at: string
}

export interface PersonaChatResponse {
  session_id: string
  content: string
  content_offer: ContentOfferPreview | null
}

export interface ChatMessage {
  role: 'user' | 'assistant' | string
  content: string
  created_at: string
}

export interface ChatSessionDetail {
  session_id: string
  user_id: number
  persona_id: string | null
  persona_name: string | null
  persona_photo_url: string | null
  persona_is_online: boolean | null
  created_at: string
  updated_at: string
  messages: ChatMessage[]
}

export interface ChatSessionSummary {
  session_id: string
  user_id: number
  persona_id: string | null
  persona_name: string | null
  persona_photo_url: string | null
  persona_is_online: boolean | null
  created_at: string
  updated_at: string
}

export interface CreditBalanceResponse {
  user_id: number
  balance: number
  frozen: number
  total: number
  total_earned: number
  total_spent: number
  updated_at: string
}

export class ApiError extends Error {
  status: number
  detail: unknown

  constructor(status: number, message: string, detail?: unknown) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.detail = detail
  }
}

export function getStoredSession() {
  return {
    token: localStorage.getItem(TOKEN_KEY),
    refresh: localStorage.getItem(REFRESH_KEY),
  }
}

export function saveSession(session: TokenResponse) {
  localStorage.setItem(TOKEN_KEY, session.token)
  localStorage.setItem(REFRESH_KEY, session.refresh)
}

export function clearSession() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(REFRESH_KEY)
}

async function parseError(response: Response) {
  const fallback = `API request failed with ${response.status}`
  try {
    const payload = await response.json()
    if (typeof payload?.detail === 'string') return { message: payload.detail, detail: payload }
    if (Array.isArray(payload?.detail)) return { message: payload.detail.map((d: { msg?: string }) => d.msg).filter(Boolean).join(', ') || fallback, detail: payload }
    if (typeof payload?.message === 'string') return { message: payload.message, detail: payload }
    return { message: fallback, detail: payload }
  } catch {
    return { message: fallback, detail: undefined }
  }
}

async function refreshAccessToken() {
  const refresh = localStorage.getItem(REFRESH_KEY)
  if (!refresh) return null

  const response = await fetch(`${API_BASE_URL}/refresh/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refresh }),
  })

  if (!response.ok) {
    clearSession()
    return null
  }

  const payload = await response.json() as TokenRefreshResponse
  localStorage.setItem(TOKEN_KEY, payload.token)
  return payload.token
}

async function request<T>(path: string, init: RequestInit = {}, retry = true): Promise<T> {
  const token = localStorage.getItem(TOKEN_KEY)
  const headers = new Headers(init.headers)
  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), 45000)
  if (!headers.has('Content-Type') && init.body) headers.set('Content-Type', 'application/json')
  if (token) headers.set('Authorization', `Bearer ${token}`)

  let response: Response
  try {
    response = await fetch(`${API_BASE_URL}${path}`, { ...init, headers, signal: controller.signal })
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new ApiError(408, 'API request timed out')
    }
    throw error
  } finally {
    window.clearTimeout(timeout)
  }

  if (response.status === 401 && retry) {
    const nextToken = await refreshAccessToken()
    if (nextToken) return request<T>(path, init, false)
  }

  if (!response.ok) {
    const error = await parseError(response)
    throw new ApiError(response.status, error.message, error.detail)
  }

  if (response.status === 204) return undefined as T
  return response.json() as Promise<T>
}

export const api = {
  login(email: string, password: string) {
    return request<TokenResponse>('/login/', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
  },

  register(payload: { email: string; password: string; first_name: string; last_name: string }) {
    return request<TokenResponse>('/register/', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
  },

  me() {
    return request<UserResponse>('/users/me')
  },

  personas() {
    return request<PersonaListItem[]>('/personas')
  },

  persona(publicId: string) {
    return request<PersonaResponse>(`/personas/${encodeURIComponent(publicId)}`)
  },

  chat(publicId: string, message: string, sessionId?: string | null) {
    return request<PersonaChatResponse>(`/personas/${encodeURIComponent(publicId)}/chat`, {
      method: 'POST',
      body: JSON.stringify({ message, session_id: sessionId ?? null }),
    })
  },

  chatSessions(publicId: string) {
    return request<ChatSessionSummary[]>(`/personas/${encodeURIComponent(publicId)}/chat/sessions`)
  },

  chatSession(publicId: string, sessionId: string) {
    return request<ChatSessionDetail>(`/personas/${encodeURIComponent(publicId)}/chat/sessions/${encodeURIComponent(sessionId)}`)
  },

  credits() {
    return request<CreditBalanceResponse>('/credits/balance')
  },
}
