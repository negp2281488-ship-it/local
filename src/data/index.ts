export interface Pack {
  id: number
  title: string
  count: number
  price: number
  emoji: string
  type: 'photo' | 'video' | 'vip'
}

export interface Profile {
  publicId?: string
  name: string
  age: number
  city: string
  emoji: string
  photo: string
  grad: string
  tags: string[]
  online: boolean
  premium: boolean
  fans: number
  bio: string
  packs: Pack[]
  telegram?: { price: number; slots: number; taken: number }
}

export interface Conversation {
  name: string
  emoji: string
  preview: string
  time: string
  unread: number
  online: boolean
}

export interface Message {
  id: string
  from: 'me' | 'her'
  text: string
  time: string
}

export const profiles: Profile[] = [
  {
    name: 'Sophia', age: 24, city: 'Москва', emoji: '🌸',
    photo: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=480&h=720&fit=crop&crop=faces,top',
    grad: 'linear-gradient(160deg,#2e0f1a,#5a1040)',
    tags: ['Арт', 'Travel', 'Кино'], online: true, premium: true, fans: 2840,
    bio: 'Люблю путешествия, читать книги и пить кофе с хорошими людьми. Ищу интересного собеседника ☕',
    packs: [
      { id: 1, title: 'Горячее лето', count: 12, price: 150, emoji: '🔥', type: 'photo' },
      { id: 2, title: 'Ночные мечты', count: 6, price: 180, emoji: '🌙', type: 'video' },
      { id: 3, title: 'Приватная коллекция', count: 8, price: 200, emoji: '💋', type: 'vip' },
    ],
    telegram: { price: 500, slots: 10, taken: 7 },
  },
  {
    name: 'Алиса', age: 22, city: 'СПб', emoji: '✨',
    photo: 'https://images.unsplash.com/photo-1488716820095-cbe80883c496?w=480&h=720&fit=crop&crop=faces,top',
    grad: 'linear-gradient(160deg,#0f1a2e,#102050)',
    tags: ['Музыка', 'Книги', 'Спорт'], online: true, premium: false, fans: 1120,
    bio: 'Музыкант, книгоман, люблю спорт и ЗОЖ. Всегда рада интересному общению 💫',
    packs: [
      { id: 1, title: 'Домашняя съёмка', count: 10, price: 120, emoji: '📸', type: 'photo' },
      { id: 2, title: 'После тренировки', count: 5, price: 90, emoji: '💪', type: 'photo' },
    ],
  },
  {
    name: 'Mia', age: 26, city: 'Казань', emoji: '💫',
    photo: 'https://images.unsplash.com/photo-1524638431109-93d95c968f03?w=480&h=720&fit=crop&crop=faces,top',
    grad: 'linear-gradient(160deg,#2e1f0f,#503010)',
    tags: ['Фото', 'Готовка', 'Танцы'], online: false, premium: true, fans: 3560,
    bio: 'Профессиональная танцовщица. Обожаю готовить и фотографировать. Жизнь — это танец 💃',
    packs: [
      { id: 1, title: 'Мои танцы', count: 6, price: 100, emoji: '💃', type: 'video' },
      { id: 2, title: 'Закат на крыше', count: 9, price: 160, emoji: '🌅', type: 'photo' },
      { id: 3, title: 'VIP набор', count: 15, price: 300, emoji: '👑', type: 'vip' },
    ],
    telegram: { price: 600, slots: 10, taken: 9 },
  },
  {
    name: 'Nika', age: 21, city: 'Екатеринбург', emoji: '🌙',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=480&h=720&fit=crop&crop=faces,top',
    grad: 'linear-gradient(160deg,#0f2e1a,#105025)',
    tags: ['Игры', 'Аниме', 'IT'], online: true, premium: false, fans: 890,
    bio: 'Геймер, аниме-маньяк, IT-студентка. Давай поиграем? 🎮',
    packs: [
      { id: 1, title: 'Cosplay Gothic', count: 9, price: 130, emoji: '🎭', type: 'photo' },
      { id: 2, title: 'Cosplay Maid', count: 7, price: 140, emoji: '🎀', type: 'photo' },
    ],
  },
  {
    name: 'Vlada', age: 25, city: 'Новосибирск', emoji: '🦋',
    photo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=480&h=720&fit=crop&crop=faces,top',
    grad: 'linear-gradient(160deg,#1a0f2e,#301060)',
    tags: ['Йога', 'ЗОЖ', 'Nature'], online: true, premium: false, fans: 1450,
    bio: 'Инструктор йоги. Природа, медитация и осознанность — моя жизнь 🧘',
    packs: [
      { id: 1, title: 'Йога: утренняя практика', count: 7, price: 90, emoji: '🧘', type: 'video' },
      { id: 2, title: 'Рассвет в лесу', count: 8, price: 110, emoji: '🌿', type: 'photo' },
    ],
  },
  {
    name: 'Kira', age: 23, city: 'Краснодар', emoji: '🌺',
    photo: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=480&h=720&fit=crop&crop=faces,top',
    grad: 'linear-gradient(160deg,#2e1a0f,#602010)',
    tags: ['Кофе', 'Кино', 'Книги'], online: false, premium: true, fans: 2100,
    bio: 'Cinephile и кофеман. Знаю всё о хорошем кино и вкусном кофе ☕🎬',
    packs: [
      { id: 1, title: 'Вечерний mood', count: 11, price: 160, emoji: '🌙', type: 'photo' },
      { id: 2, title: 'Kinky Cinema', count: 6, price: 180, emoji: '🎬', type: 'video' },
      { id: 3, title: 'Секретный альбом', count: 5, price: 250, emoji: '🔐', type: 'vip' },
    ],
    telegram: { price: 450, slots: 10, taken: 5 },
  },
  {
    name: 'Lena', age: 28, city: 'Москва', emoji: '🍓',
    photo: 'https://images.unsplash.com/photo-1513097633097-329a3a964b4b?w=480&h=720&fit=crop&crop=faces,top',
    grad: 'linear-gradient(160deg,#2e0f0f,#600f1a)',
    tags: ['Веган', 'Спорт', 'Travel'], online: true, premium: false, fans: 980,
    bio: 'Веган, ЗОЖ, путешествия. Хочу показать мир глазами счастливого человека 🍓',
    packs: [
      { id: 1, title: 'Фитнес фото', count: 8, price: 110, emoji: '💪', type: 'photo' },
      { id: 2, title: 'Пляж Бали', count: 11, price: 130, emoji: '🌴', type: 'photo' },
    ],
  },
  {
    name: 'Diana', age: 24, city: 'Уфа', emoji: '🌊',
    photo: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=480&h=720&fit=crop&crop=faces,top',
    grad: 'linear-gradient(160deg,#0f1a2e,#0f2540)',
    tags: ['Серфинг', 'Море', 'Фото'], online: true, premium: true, fans: 3200,
    bio: 'Серфингистка. Море, солнце, свобода. Моя жизнь — вечное лето 🌊',
    packs: [
      { id: 1, title: 'Пляжная серия', count: 14, price: 180, emoji: '🏖️', type: 'photo' },
      { id: 2, title: 'Под водой', count: 6, price: 140, emoji: '🤿', type: 'video' },
      { id: 3, title: 'Закат и волны', count: 9, price: 160, emoji: '🌅', type: 'photo' },
    ],
    telegram: { price: 550, slots: 10, taken: 8 },
  },
]

export const conversations: Conversation[] = [
  { name: 'Sophia',  emoji: '🌸', preview: 'Привет! Как дела? 😊',           time: '2 мин',  unread: 3, online: true  },
  { name: 'Алиса',   emoji: '✨', preview: 'Ты такой интересный человек...', time: '15 мин', unread: 1, online: true  },
  { name: 'Mia',     emoji: '💫', preview: 'Жду твоего сообщения 💕',        time: '1 час',  unread: 0, online: false },
  { name: 'Nika',    emoji: '🌙', preview: 'Любишь аниме?',                  time: '3 час',  unread: 0, online: true  },
  { name: 'Vlada',   emoji: '🦋', preview: 'Сегодня такой чудесный день!',   time: 'Вчера',  unread: 0, online: true  },
  { name: 'Kira',    emoji: '🌺', preview: 'Расскажи о себе побольше',       time: 'Вчера',  unread: 0, online: false },
  { name: 'Lena',    emoji: '🍓', preview: 'Может встретимся? ☕',            time: 'Пн',     unread: 0, online: true  },
]

export const initialMessages: Record<string, Message[]> = {
  Sophia: [
    { id: '1', from: 'her', text: 'Привет! Я давно тебя заметила 😊', time: '14:32' },
    { id: '2', from: 'me',  text: 'Привет, Sophia! Рад познакомиться 😊', time: '14:33' },
    { id: '3', from: 'her', text: 'Расскажи о себе! Чем занимаешься?', time: '14:33' },
    { id: '4', from: 'me',  text: 'Работаю в IT, люблю путешествовать. А ты?', time: '14:35' },
    { id: '5', from: 'her', text: 'Ой, обожаю путешествия! Я недавно была в Барселоне — это просто сказка 🌊✨', time: '14:36' },
    { id: '6', from: 'her', text: 'Кстати, ты очень интересно пишешь. Мне нравится 💕', time: '14:37' },
  ],
  Алиса: [
    { id: '1', from: 'her', text: 'Привет! Увидела тебя в рекомендациях', time: 'Вчера' },
    { id: '2', from: 'me',  text: 'Привет! Приятно познакомиться 😊', time: 'Вчера' },
    { id: '3', from: 'her', text: 'Ты такой интересный человек... хочу узнать тебя получше', time: 'Сегодня' },
  ],
}

export const autoReplies: Record<string, string[]> = {
  Sophia: [
    'Ты такой интересный! Расскажи мне ещё что-нибудь 💕',
    'Мне так нравится с тобой разговаривать 😊',
    'Может встретимся как-нибудь? ☕',
    'Ты точно особенный... чувствую это 🌸',
  ],
  default: [
    'Это так мило! 😊',
    'Расскажи мне больше...',
    'Ты точно умеешь говорить комплименты 💕',
    'Обожаю таких людей как ты!',
    'Продолжай, мне интересно 🌸',
  ],
}

export const coinPackages = [
  { id: 1, coins: 100,  bonus: 0,   price: 99,   label: 'Старт',       emoji: '🪙' },
  { id: 2, coins: 300,  bonus: 30,  price: 249,  label: 'Популярный',  emoji: '💎', popular: true },
  { id: 3, coins: 600,  bonus: 100, price: 449,  label: 'Выгодный',    emoji: '💰' },
  { id: 4, coins: 1500, bonus: 300, price: 999,  label: 'VIP',         emoji: '👑' },
]

export const swipeProfiles = profiles.map(p => ({ ...p }))
