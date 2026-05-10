import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Crown, Lock, Heart, MessageCircle, ChevronRight, Star, Play, Plus } from 'lucide-react'
import { useStore } from '../store/useStore'

type FeedTab = 'for-you' | 'subscriptions' | 'favorites'

const feedTabs: { id: FeedTab; label: string }[] = [
  { id: 'for-you', label: 'Для вас' },
  { id: 'subscriptions', label: 'Подписки' },
  { id: 'favorites', label: 'Избранное' },
]

export default function Discover() {
  const [activeTab, setActiveTab] = useState<FeedTab>('for-you')
  const { openProfileOverlay, setCurrentChat, setScreen, profiles, conversations, likedProfiles, likeProfile, token, openAuth } = useStore()

  const stories = profiles.slice(0, 6)
  const feedPosts = profiles.slice(0, 4)
  const recentMessages = conversations.slice(0, 3)
  const recommendedCreators = profiles.slice(4, 7)
  const continueWatching = profiles.slice(0, 3)

  const requestLogin = () => {
    openAuth('login')
    setScreen('welcome')
  }

  const handleCardClick = (name: string) => {
    if (!token) {
      requestLogin()
      return
    }
    setCurrentChat(name)
    setScreen('chat')
  }

  const handleProfileClick = (name: string) => {
    if (!token) {
      requestLogin()
      return
    }
    openProfileOverlay(name)
  }

  const handleLike = (e: React.MouseEvent, name: string) => {
    e.stopPropagation()
    if (!token) {
      requestLogin()
      return
    }
    likeProfile(name)
  }

  return (
    <div className="min-h-full bg-bg-cream pb-4">
      {/* Stories */}
      <section className="px-4 py-4">
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
          {/* Add Story Button */}
          <div className="flex flex-shrink-0 flex-col items-center gap-1.5">
            <button className="relative w-16 h-16 rounded-full bg-bg-elevated border-2 border-dashed border-black/10 flex items-center justify-center">
              <Plus size={20} className="text-text-muted" />
            </button>
            <span className="text-[10px] text-text-muted w-16 text-center truncate">Добавить</span>
          </div>

          {/* Creator Stories */}
          {stories.map((profile) => (
            <motion.button
              key={profile.name}
              className="flex flex-shrink-0 flex-col items-center gap-1.5"
              whileTap={{ scale: 0.95 }}
              onClick={() => handleProfileClick(profile.name)}
            >
              <div className={profile.online ? 'story-ring' : 'story-ring-viewed'}>
                <div className="w-[60px] h-[60px] rounded-full overflow-hidden bg-bg-surface">
                  <img 
                    src={profile.photo} 
                    alt={profile.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <span className="text-[10px] text-text-secondary w-16 text-center truncate">{profile.name}</span>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Feed Tabs */}
      <section className="px-4 mb-4">
        <div className="flex items-center gap-1 bg-bg-surface rounded-xl p-1 shadow-soft">
          {feedTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-primary text-white shadow-soft'
                  : 'text-text-muted hover:text-text-secondary'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="px-4 grid gap-4 lg:grid-cols-3">
        {/* Feed Column */}
        <div className="lg:col-span-2 space-y-4">
          {/* Feed Posts */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              {feedPosts.map((post, index) => (
                <motion.article
                  key={post.name}
                  className="card-premium overflow-hidden"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {/* Post Header */}
                  <div className="flex items-center gap-3 p-4">
                    <button 
                      onClick={() => handleProfileClick(post.name)}
                      className="relative"
                    >
                      <div className="story-ring">
                        <div className="w-10 h-10 rounded-full overflow-hidden">
                          <img src={post.photo} alt={post.name} className="w-full h-full object-cover" />
                        </div>
                      </div>
                      {post.online && (
                        <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-online border-2 border-white" />
                      )}
                    </button>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-medium text-sm text-text-primary">{post.name}</span>
                        {post.premium && (
                          <span className="w-4 h-4 rounded-full bg-primary flex items-center justify-center">
                            <Star size={10} className="text-white fill-white" />
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-text-muted">{Math.floor(Math.random() * 5) + 1} ч. назад</span>
                    </div>
                    <span className="tag-premium text-[10px]">Эксклюзив</span>
                  </div>

                  {/* Post Content */}
                  <div className="px-4 pb-3">
                    <p className="text-sm text-text-secondary mb-2">{post.bio}</p>
                    <span className="text-xs text-primary font-medium">Только для вас</span>
                  </div>

                  {/* Post Image */}
                  <div 
                    className="relative aspect-[4/3] cursor-pointer"
                    onClick={() => handleCardClick(post.name)}
                  >
                    <img 
                      src={post.photo} 
                      alt=""
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    
                    {!token && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm">
                        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 text-sm font-medium text-text-primary">
                          <Lock size={16} />
                          Войти для просмотра
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Post Actions */}
                  <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-4">
                      <button 
                        onClick={(e) => handleLike(e, post.name)}
                        className="flex items-center gap-1.5 text-text-secondary hover:text-primary transition-colors"
                      >
                        <Heart 
                          size={20} 
                          className={likedProfiles.includes(post.name) ? 'fill-primary text-primary' : ''}
                        />
                        <span className="text-sm">{post.fans}</span>
                      </button>
                      <button 
                        onClick={() => handleCardClick(post.name)}
                        className="flex items-center gap-1.5 text-text-secondary hover:text-primary transition-colors"
                      >
                        <MessageCircle size={20} />
                        <span className="text-sm">{Math.floor(Math.random() * 50)}</span>
                      </button>
                    </div>
                    <button 
                      onClick={() => handleCardClick(post.name)}
                      className="btn-primary py-2 px-4 text-sm flex items-center gap-1.5"
                    >
                      Смотреть контент
                      <Lock size={14} />
                    </button>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Sidebar Column */}
        <div className="space-y-4 lg:block">
          {/* Recent Messages */}
          <div className="card-premium p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium text-text-primary">Недавние сообщения</h3>
              <span className="w-5 h-5 rounded-full bg-primary text-white text-xs flex items-center justify-center">
                {recentMessages.filter(m => m.unread > 0).length || 2}
              </span>
            </div>

            <div className="space-y-3">
              {recentMessages.map((message) => (
                <button
                  key={message.name}
                  onClick={() => handleCardClick(message.name)}
                  className="flex items-center gap-3 w-full text-left group"
                >
                  <div className="relative flex-shrink-0">
                    <div className="w-10 h-10 rounded-full overflow-hidden">
                      <img 
                        src={profiles.find(p => p.name === message.name)?.photo} 
                        alt={message.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {message.online && (
                      <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-online border-2 border-white" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text-primary truncate">{message.name}</p>
                    <p className="text-xs text-text-muted truncate">{message.preview}</p>
                  </div>
                  {message.unread > 0 && (
                    <span className="w-5 h-5 rounded-full bg-primary text-white text-[10px] flex items-center justify-center flex-shrink-0">
                      {message.unread}
                    </span>
                  )}
                </button>
              ))}
            </div>

            <button 
              onClick={() => setScreen('chat')}
              className="w-full mt-4 py-2 text-sm font-medium text-primary hover:bg-bg-elevated rounded-xl transition-colors flex items-center justify-center gap-1"
            >
              Все сообщения
              <ChevronRight size={16} />
            </button>
          </div>

          {/* Recommended Creators */}
          <div className="card-premium p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium text-text-primary">Рекомендуем для вас</h3>
            </div>

            <div className="space-y-3">
              {recommendedCreators.map((creator) => (
                <button
                  key={creator.name}
                  onClick={() => handleProfileClick(creator.name)}
                  className="flex items-center gap-3 w-full text-left group"
                >
                  <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                    <img 
                      src={creator.photo} 
                      alt={creator.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1">
                      <p className="text-sm font-medium text-text-primary truncate">{creator.name}</p>
                      {creator.premium && <Crown size={12} className="text-gold flex-shrink-0" />}
                    </div>
                    <p className="text-xs text-text-muted">@{creator.name.toLowerCase()}</p>
                  </div>
                  <button className="btn-outline py-1.5 px-3 text-xs">
                    Подписаться
                  </button>
                </button>
              ))}
            </div>

            <button className="w-full mt-4 py-2 text-sm font-medium text-primary hover:bg-bg-elevated rounded-xl transition-colors flex items-center justify-center gap-1">
              Смотреть всех
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Continue Watching */}
      <section className="px-4 mt-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-serif text-xl font-medium text-text-primary">Продолжить просмотр</h2>
          <button className="text-sm font-medium text-primary flex items-center gap-1">
            Смотреть все
            <ChevronRight size={16} />
          </button>
        </div>

        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
          {continueWatching.map((video, index) => (
            <motion.button
              key={video.name}
              className="flex-shrink-0 w-40"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleCardClick(video.name)}
            >
              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-soft mb-2">
                <img 
                  src={video.photo} 
                  alt={video.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center">
                    <Play size={16} className="text-text-primary ml-0.5" />
                  </div>
                </div>
                <div className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/70 text-white text-[10px] font-medium">
                  {Math.floor(Math.random() * 15) + 5}:{String(Math.floor(Math.random() * 60)).padStart(2, '0')}
                </div>
              </div>
              <p className="text-sm font-medium text-text-primary truncate">{video.name}</p>
              <p className="text-xs text-text-muted truncate">{video.tags[0] || 'Видео'}</p>
            </motion.button>
          ))}
        </div>
      </section>
    </div>
  )
}
