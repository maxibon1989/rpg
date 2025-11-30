'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore } from '../store/gameStore'
import { 
  Home, User, Map, Backpack, BarChart3, 
  Plus, X, Play, Check, Zap, Flame, 
  Skull, Timer, Trophy, Swords, Shield,
  ChevronRight, Star, Lock, Unlock,
  Clock, Target, TrendingUp, Award
} from 'lucide-react'

// Utility Components
const ProgressBar = ({ value, max, color = '#4BB2F9', height = 8, showLabel = false }) => {
  const percent = Math.min((value / max) * 100, 100)
  return (
    <div style={{ width: '100%' }}>
      <div style={{
        width: '100%',
        height,
        background: 'rgba(255,255,255,0.05)',
        borderRadius: height / 2,
        overflow: 'hidden',
        border: '1px solid rgba(255,255,255,0.1)'
      }}>
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          style={{
            height: '100%',
            background: `linear-gradient(90deg, ${color}66, ${color})`,
            boxShadow: `0 0 10px ${color}66`,
          }} 
        />
      </div>
      {showLabel && (
        <div style={{ fontSize: 11, color: '#A0A0A0', marginTop: 4, textAlign: 'right' }}>
          {value.toLocaleString()} / {max.toLocaleString()}
        </div>
      )}
    </div>
  )
}

const Card = ({ children, style = {}, onClick, glow = false, glowColor = '#4BB2F9', className = '' }) => (
  <motion.div 
    onClick={onClick}
    whileHover={onClick ? { scale: 1.02 } : {}}
    whileTap={onClick ? { scale: 0.98 } : {}}
    className={`card ${className}`}
    style={{
      cursor: onClick ? 'pointer' : 'default',
      boxShadow: glow ? `0 0 20px ${glowColor}33, inset 0 1px 0 rgba(255,255,255,0.05)` : 'inset 0 1px 0 rgba(255,255,255,0.05)',
      ...style
    }}
  >
    {children}
  </motion.div>
)

const Button = ({ children, onClick, variant = 'primary', disabled = false, style = {}, icon: Icon }) => {
  const variants = {
    primary: {
      background: 'linear-gradient(145deg, #4BB2F9 0%, #2a8fd4 100%)',
      color: '#fff',
      boxShadow: '0 4px 15px rgba(75, 178, 249, 0.3)'
    },
    secondary: {
      background: 'transparent',
      color: '#E0E0E0',
      border: '1px solid rgba(255,255,255,0.2)'
    },
    danger: {
      background: 'linear-gradient(145deg, #E05E5E 0%, #c44 100%)',
      color: '#fff'
    },
    gold: {
      background: 'linear-gradient(145deg, #D99D2B 0%, #b8841f 100%)',
      color: '#fff',
      boxShadow: '0 4px 15px rgba(217, 157, 43, 0.3)'
    },
    success: {
      background: 'linear-gradient(145deg, #50C878 0%, #3da55c 100%)',
      color: '#fff',
      boxShadow: '0 4px 15px rgba(80, 200, 120, 0.3)'
    }
  }

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: disabled ? 1 : 1.02, y: disabled ? 0 : -2 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        padding: '12px 24px',
        borderRadius: 8,
        fontSize: 14,
        fontWeight: 600,
        fontFamily: 'inherit',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        border: 'none',
        ...variants[variant],
        ...style
      }}
    >
      {Icon && <Icon size={18} />}
      {children}
    </motion.button>
  )
}

const Badge = ({ children, color = '#4BB2F9', style = {} }) => (
  <span style={{
    display: 'inline-flex',
    alignItems: 'center',
    padding: '4px 10px',
    borderRadius: 4,
    fontSize: 11,
    fontWeight: 600,
    background: `${color}22`,
    color: color,
    border: `1px solid ${color}44`,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    ...style
  }}>
    {children}
  </span>
)

const getDifficultyColor = (difficulty) => {
  const colors = { 1: '#50C878', 2: '#4BB2F9', 3: '#9A7DDC', 4: '#D99D2B', 5: '#E05E5E' }
  return colors[difficulty] || '#A0A0A0'
}

const getRarityColor = (rarity) => {
  const colors = {
    common: '#A0A0A0', magic: '#4BB2F9', rare: '#9A7DDC',
    epic: '#D99D2B', legendary: '#FF716B', mythic: '#FF4444'
  }
  return colors[rarity] || '#A0A0A0'
}

const getCategoryIcon = (category) => {
  const icons = {
    work: '⚔️', health: '❤️', home: '🏠', admin: '📜',
    learning: '📚', finance: '💰', kids: '👶'
  }
  return icons[category] || '⚔️'
}

// Navigation
const NavBar = ({ active, setActive }) => {
  const items = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'character', icon: User, label: 'Character' },
    { id: 'world', icon: Map, label: 'World' },
    { id: 'inventory', icon: Backpack, label: 'Inventory' },
    { id: 'stats', icon: BarChart3, label: 'Stats' }
  ]

  return (
    <nav style={{
      position: 'fixed',
      bottom: 0,
      left: '50%',
      transform: 'translateX(-50%)',
      width: '100%',
      maxWidth: 480,
      height: 70,
      background: 'linear-gradient(180deg, #1a1a1a 0%, #121212 100%)',
      borderTop: '1px solid rgba(255,255,255,0.08)',
      display: 'flex',
      justifyContent: 'space-around',
      alignItems: 'center',
      padding: '0 10px',
      zIndex: 100
    }}>
      {items.map(item => {
        const Icon = item.icon
        return (
          <motion.button
            key={item.id}
            onClick={() => setActive(item.id)}
            whileTap={{ scale: 0.9 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 4,
              background: 'none',
              border: 'none',
              padding: '8px 16px',
              cursor: 'pointer',
              opacity: active === item.id ? 1 : 0.5,
            }}
          >
            <Icon 
              size={22} 
              color={active === item.id ? '#4BB2F9' : '#A0A0A0'}
              style={{ filter: active === item.id ? 'drop-shadow(0 0 8px #4BB2F9)' : 'none' }}
            />
            <span style={{ 
              fontSize: 10, 
              color: active === item.id ? '#4BB2F9' : '#A0A0A0',
              fontWeight: 500,
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>
              {item.label}
            </span>
          </motion.button>
        )
      })}
    </nav>
  )
}

// Header
const Header = ({ character }) => (
  <header style={{
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '16px 20px',
    background: 'linear-gradient(180deg, #1a1a1a 0%, transparent 100%)',
    position: 'sticky',
    top: 0,
    zIndex: 50
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <motion.div 
        whileHover={{ scale: 1.1 }}
        style={{
          width: 48,
          height: 48,
          borderRadius: '50%',
          background: 'linear-gradient(145deg, #2a2a2a, #1a1a1a)',
          border: '2px solid #4BB2F9',
          boxShadow: '0 0 15px rgba(75, 178, 249, 0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 20
        }}
      >
        {character.class === 'strategist' ? '⚔️' : 
         character.class === 'builder' ? '🔨' : 
         character.class === 'executor' ? '🎯' : '🛡️'}
      </motion.div>
      <div>
        <div style={{ fontSize: 16, fontWeight: 600, color: '#E0E0E0' }}>{character.name}</div>
        <div style={{ fontSize: 12, color: '#A0A0A0', textTransform: 'capitalize' }}>
          Lvl {character.level} {character.class}
        </div>
      </div>
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <div style={{ fontSize: 18, fontWeight: 700, color: '#D99D2B' }}>
        {character.gold.toLocaleString()} 💰
      </div>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        padding: '6px 12px',
        background: 'rgba(80, 200, 120, 0.15)',
        borderRadius: 20,
        border: '1px solid rgba(80, 200, 120, 0.3)'
      }}>
        <Flame size={16} color="#50C878" />
        <span style={{ fontSize: 14, fontWeight: 700, color: '#50C878' }}>{character.streak}</span>
      </div>
    </div>
  </header>
)

// Quest Card
const QuestCard = ({ quest, onStart, isActive, onDelete }) => (
  <Card 
    glow={isActive} 
    glowColor={getDifficultyColor(quest.difficulty)}
    style={{ marginBottom: 12 }}
  >
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ fontSize: 24 }}>{getCategoryIcon(quest.category)}</span>
        <div>
          <h3 style={{ fontSize: 16, fontWeight: 600, color: '#E0E0E0', margin: 0, fontFamily: 'var(--font-display)' }}>
            {quest.title}
          </h3>
          <div style={{ fontSize: 12, color: '#A0A0A0', marginTop: 4 }}>
            {quest.duration} min • Return {quest.returnScore}
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Badge color={getDifficultyColor(quest.difficulty)}>Tier {quest.difficulty}</Badge>
        {onDelete && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => { e.stopPropagation(); onDelete(quest.id) }}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}
          >
            <X size={16} color="#666" />
          </motion.button>
        )}
      </div>
    </div>
    
    {quest.affixes && quest.affixes.length > 0 && (
      <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
        {quest.affixes.map((affix, i) => (
          <Badge key={i} color="#9A7DDC" style={{ fontSize: 10 }}>
            ✨ {affix.name || affix}
          </Badge>
        ))}
      </div>
    )}
    
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ fontSize: 18, fontWeight: 700, color: '#4BB2F9', textShadow: '0 0 10px rgba(75, 178, 249, 0.5)' }}>
        +{quest.xp || quest.duration * 5} XP
      </div>
      <Button 
        onClick={() => onStart(quest)} 
        variant={isActive ? 'gold' : 'primary'}
        disabled={isActive}
        icon={isActive ? Timer : Play}
      >
        {isActive ? 'Active' : 'Start'}
      </Button>
    </div>
  </Card>
)

// Active Quest Panel
const ActiveQuestPanel = ({ quest, timeRemaining, onComplete, onCancel }) => (
  <Card glow glowColor="#D99D2B" style={{ marginBottom: 20 }}>
    <div style={{ 
      position: 'absolute', top: 0, left: 0, right: 0, height: 3,
      background: 'linear-gradient(90deg, #D99D2B, #FF716B)',
      borderRadius: '12px 12px 0 0'
    }} />
    
    <div style={{ textAlign: 'center', marginBottom: 16 }}>
      <div style={{ fontSize: 12, color: '#A0A0A0', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 8 }}>
        Active Quest
      </div>
      <h2 style={{ fontSize: 20, fontWeight: 700, color: '#E0E0E0', margin: 0, fontFamily: 'var(--font-display)' }}>
        {quest.title}
      </h2>
    </div>
    
    <motion.div 
      initial={{ scale: 0.9 }}
      animate={{ scale: 1 }}
      style={{ 
        fontSize: 48, fontWeight: 700, color: '#D99D2B', textAlign: 'center',
        fontFamily: 'monospace', textShadow: '0 0 20px rgba(217, 157, 43, 0.5)', marginBottom: 16
      }}
    >
      {Math.floor(timeRemaining / 60)}:{String(timeRemaining % 60).padStart(2, '0')}
    </motion.div>
    
    <ProgressBar value={quest.duration * 60 - timeRemaining} max={quest.duration * 60} color="#D99D2B" height={6} />
    
    <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
      <Button onClick={onCancel} variant="secondary" style={{ flex: 1 }} icon={X}>Cancel</Button>
      <Button onClick={onComplete} variant="success" style={{ flex: 2 }} icon={Check}>Complete</Button>
    </div>
  </Card>
)

// Add Quest Modal
const AddQuestModal = ({ isOpen, onClose, onAdd }) => {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('work')
  const [duration, setDuration] = useState(30)
  const [difficulty, setDifficulty] = useState(2)
  const [returnScore, setReturnScore] = useState(3)

  const handleSubmit = () => {
    if (!title.trim()) return
    onAdd({
      title: title.trim(),
      category,
      duration: parseInt(duration),
      difficulty: parseInt(difficulty),
      returnScore: parseInt(returnScore),
      xp: duration * 5 * difficulty,
    })
    setTitle('')
    onClose()
  }

  if (!isOpen) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
        background: 'rgba(0,0,0,0.85)', display: 'flex', alignItems: 'center',
        justifyContent: 'center', zIndex: 200, padding: 20
      }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        onClick={e => e.stopPropagation()}
        style={{
          background: '#1a1a1a', borderRadius: 16, padding: 24,
          width: '100%', maxWidth: 360, border: '1px solid rgba(255,255,255,0.1)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <h2 style={{ fontSize: 20, fontFamily: 'var(--font-display)', margin: 0 }}>New Quest</h2>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <X size={24} color="#666" />
          </motion.button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <label style={{ fontSize: 12, color: '#A0A0A0', marginBottom: 6, display: 'block' }}>Quest Name</label>
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Enter quest name..."
              style={{ width: '100%' }}
            />
          </div>

          <div>
            <label style={{ fontSize: 12, color: '#A0A0A0', marginBottom: 6, display: 'block' }}>Category</label>
            <select value={category} onChange={e => setCategory(e.target.value)} style={{ width: '100%' }}>
              <option value="work">⚔️ Work</option>
              <option value="health">❤️ Health</option>
              <option value="home">🏠 Home</option>
              <option value="admin">📜 Admin</option>
              <option value="learning">📚 Learning</option>
              <option value="finance">💰 Finance</option>
              <option value="kids">👶 Kids</option>
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
            <div>
              <label style={{ fontSize: 12, color: '#A0A0A0', marginBottom: 6, display: 'block' }}>Duration</label>
              <select value={duration} onChange={e => setDuration(e.target.value)} style={{ width: '100%' }}>
                <option value={5}>5 min</option>
                <option value={15}>15 min</option>
                <option value={30}>30 min</option>
                <option value={45}>45 min</option>
                <option value={60}>60 min</option>
                <option value={90}>90 min</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: 12, color: '#A0A0A0', marginBottom: 6, display: 'block' }}>Difficulty</label>
              <select value={difficulty} onChange={e => setDifficulty(e.target.value)} style={{ width: '100%' }}>
                {[1,2,3,4,5].map(d => <option key={d} value={d}>Tier {d}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: 12, color: '#A0A0A0', marginBottom: 6, display: 'block' }}>Return</label>
              <select value={returnScore} onChange={e => setReturnScore(e.target.value)} style={{ width: '100%' }}>
                {[1,2,3,4,5].map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
          </div>

          <Button onClick={handleSubmit} variant="primary" style={{ width: '100%', marginTop: 8 }} icon={Plus}>
            Create Quest
          </Button>
        </div>
      </motion.div>
    </motion.div>
  )
}

// Rift Mode Screen
const RiftMode = ({ onEnd }) => {
  const { riftScore, riftTimeRemaining, riftQuests, tickRiftTimer, completeRiftQuest, endRift } = useGameStore()

  useEffect(() => {
    const timer = setInterval(tickRiftTimer, 1000)
    return () => clearInterval(timer)
  }, [tickRiftTimer])

  useEffect(() => {
    if (riftTimeRemaining <= 0) {
      const results = endRift()
      onEnd(results)
    }
  }, [riftTimeRemaining, endRift, onEnd])

  const completedCount = riftQuests.filter(q => q.completed).length

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
        background: 'linear-gradient(180deg, #0a0a1a 0%, #1a0a2a 100%)',
        zIndex: 300, padding: 20, overflow: 'auto'
      }}
    >
      <div style={{ maxWidth: 480, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            style={{ fontSize: 48, marginBottom: 8 }}
          >
            🌀
          </motion.div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 28, color: '#9A7DDC', margin: 0 }}>
            RIFT OPEN
          </h1>
        </div>

        {/* Timer */}
        <div style={{
          background: 'rgba(154, 125, 220, 0.1)',
          borderRadius: 12,
          padding: 16,
          marginBottom: 24,
          border: '1px solid rgba(154, 125, 220, 0.3)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 12, color: '#A0A0A0' }}>Time Remaining</div>
              <div style={{ fontSize: 32, fontWeight: 700, color: '#9A7DDC', fontFamily: 'monospace' }}>
                {Math.floor(riftTimeRemaining / 60)}:{String(riftTimeRemaining % 60).padStart(2, '0')}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 12, color: '#A0A0A0' }}>Score</div>
              <div style={{ fontSize: 32, fontWeight: 700, color: '#D99D2B' }}>{riftScore}</div>
            </div>
          </div>
          <ProgressBar value={riftTimeRemaining} max={600} color="#9A7DDC" height={4} />
        </div>

        {/* Progress */}
        <div style={{ marginBottom: 16, textAlign: 'center' }}>
          <span style={{ color: '#50C878', fontWeight: 600 }}>{completedCount}</span>
          <span style={{ color: '#A0A0A0' }}> / {riftQuests.length} quests cleared</span>
        </div>

        {/* Quest Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
          {riftQuests.map(quest => (
            <motion.button
              key={quest.id}
              whileHover={{ scale: quest.completed ? 1 : 1.05 }}
              whileTap={{ scale: quest.completed ? 1 : 0.95 }}
              onClick={() => !quest.completed && completeRiftQuest(quest.id)}
              disabled={quest.completed}
              style={{
                background: quest.completed 
                  ? 'rgba(80, 200, 120, 0.2)' 
                  : 'linear-gradient(145deg, #2a2a3a, #1a1a2a)',
                border: `1px solid ${quest.completed ? 'rgba(80, 200, 120, 0.5)' : 'rgba(154, 125, 220, 0.3)'}`,
                borderRadius: 12,
                padding: 16,
                cursor: quest.completed ? 'default' : 'pointer',
                textAlign: 'center'
              }}
            >
              <div style={{ fontSize: 24, marginBottom: 8 }}>
                {quest.completed ? '✅' : '⚡'}
              </div>
              <div style={{ fontSize: 14, color: '#E0E0E0', marginBottom: 4 }}>{quest.name}</div>
              <div style={{ fontSize: 12, color: quest.completed ? '#50C878' : '#9A7DDC' }}>
                {quest.completed ? 'Complete!' : `+${quest.points} pts`}
              </div>
            </motion.button>
          ))}
        </div>

        {/* Exit Button */}
        <Button 
          onClick={() => {
            const results = endRift()
            onEnd(results)
          }} 
          variant="danger" 
          style={{ width: '100%', marginTop: 24 }}
        >
          Exit Rift Early
        </Button>
      </div>
    </motion.div>
  )
}

// Boss Battle Screen
const BossBattle = ({ onEnd }) => {
  const { bossActive, currentBoss, bossHP, battleLog, attackBoss, fleeBoss, defeatBoss } = useGameStore()
  const [isAttacking, setIsAttacking] = useState(false)

  const handleAttack = () => {
    setIsAttacking(true)
    setTimeout(() => {
      attackBoss()
      setIsAttacking(false)
    }, 500)
  }

  useEffect(() => {
    if (bossHP <= 0 && currentBoss) {
      setTimeout(() => onEnd({ victory: true }), 1000)
    }
  }, [bossHP, currentBoss, onEnd])

  if (!bossActive || !currentBoss) return null

  const hpPercent = Math.max(0, (bossHP / (currentBoss.hp * 1.5)) * 100)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
        background: 'linear-gradient(180deg, #1a0a0a 0%, #2a1010 100%)',
        zIndex: 300, padding: 20, overflow: 'auto'
      }}
    >
      <div style={{ maxWidth: 480, margin: '0 auto' }}>
        {/* Boss */}
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <motion.div
            animate={isAttacking ? { x: [-10, 10, -10, 10, 0] } : { scale: [1, 1.05, 1] }}
            transition={{ repeat: isAttacking ? 0 : Infinity, duration: isAttacking ? 0.5 : 3 }}
            style={{ fontSize: 80, marginBottom: 16 }}
          >
            {currentBoss.icon}
          </motion.div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 24, color: '#E05E5E', margin: 0 }}>
            {currentBoss.name}
          </h1>
        </div>

        {/* HP Bar */}
        <div style={{
          background: 'rgba(224, 94, 94, 0.1)',
          borderRadius: 12,
          padding: 16,
          marginBottom: 24,
          border: '1px solid rgba(224, 94, 94, 0.3)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ color: '#A0A0A0', fontSize: 12 }}>Boss HP</span>
            <span style={{ color: '#E05E5E', fontWeight: 600 }}>{Math.max(0, bossHP)}</span>
          </div>
          <div style={{
            height: 12,
            background: 'rgba(255,255,255,0.05)',
            borderRadius: 6,
            overflow: 'hidden'
          }}>
            <motion.div
              animate={{ width: `${hpPercent}%` }}
              style={{
                height: '100%',
                background: hpPercent > 50 ? '#E05E5E' : hpPercent > 25 ? '#D99D2B' : '#FF4444',
                boxShadow: `0 0 10px ${hpPercent > 50 ? '#E05E5E' : '#FF4444'}`
              }}
            />
          </div>
        </div>

        {/* Battle Log */}
        <div style={{
          background: '#0a0a0a',
          borderRadius: 12,
          padding: 16,
          marginBottom: 24,
          maxHeight: 150,
          overflow: 'auto'
        }}>
          {battleLog.map((log, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              style={{ fontSize: 13, color: '#A0A0A0', marginBottom: 4 }}
            >
              {log}
            </motion.div>
          ))}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 12 }}>
          <Button 
            onClick={() => { fleeBoss(); onEnd({ victory: false }) }} 
            variant="secondary" 
            style={{ flex: 1 }}
          >
            Flee
          </Button>
          <Button 
            onClick={handleAttack} 
            variant="danger" 
            style={{ flex: 2 }}
            disabled={isAttacking}
            icon={Swords}
          >
            {isAttacking ? 'Attacking...' : 'Attack!'}
          </Button>
        </div>
      </div>
    </motion.div>
  )
}

// Home Screen
const HomeScreen = () => {
  const { 
    character, quests, activeQuest, questTimer, chainCount,
    startQuest, completeQuest, cancelQuest, tickTimer, addQuest, deleteQuest,
    buffs, debuffs, riftActive, startRift, startBossBattle, weeklyBossDefeated
  } = useGameStore()
  
  const [showAddModal, setShowAddModal] = useState(false)
  const [showRift, setShowRift] = useState(false)
  const [showBoss, setShowBoss] = useState(false)
  const [completionResult, setCompletionResult] = useState(null)

  useEffect(() => {
    if (activeQuest && questTimer > 0) {
      const timer = setInterval(tickTimer, 1000)
      return () => clearInterval(timer)
    }
  }, [activeQuest, questTimer, tickTimer])

  const handleStartQuest = (quest) => {
    if (!activeQuest) {
      startQuest(quest)
    }
  }

  const handleCompleteQuest = () => {
    const result = completeQuest()
    setCompletionResult(result)
    setTimeout(() => setCompletionResult(null), 3000)
    
    if (result?.riftTrigger) {
      setTimeout(() => {
        startRift()
        setShowRift(true)
      }, 1500)
    }
  }

  const handleRiftEnd = (results) => {
    setShowRift(false)
    setCompletionResult({ ...results, isRift: true })
    setTimeout(() => setCompletionResult(null), 3000)
  }

  const handleBossEnd = (results) => {
    setShowBoss(false)
    if (results.victory) {
      setCompletionResult({ bossVictory: true })
      setTimeout(() => setCompletionResult(null), 3000)
    }
  }

  const pendingQuests = quests.filter(q => q.status === 'pending')
  const riftProgress = Math.min(chainCount, 3)

  if (showRift && riftActive) {
    return <RiftMode onEnd={handleRiftEnd} />
  }

  if (showBoss) {
    return <BossBattle onEnd={handleBossEnd} />
  }

  return (
    <div style={{ padding: '0 20px 100px' }}>
      <Header character={character} />
      
      {/* XP Bar */}
      <div style={{ marginBottom: 20, padding: '0 4px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ fontSize: 12, color: '#A0A0A0' }}>Level {character.level}</span>
          <span style={{ fontSize: 12, color: '#4BB2F9' }}>
            {character.xp.toLocaleString()} / {character.xpToNext.toLocaleString()} XP
          </span>
        </div>
        <ProgressBar value={character.xp} max={character.xpToNext} color="#4BB2F9" height={6} />
      </div>

      {/* Completion Toast */}
      <AnimatePresence>
        {completionResult && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            style={{
              position: 'fixed', top: 80, left: 20, right: 20,
              background: completionResult.bossVictory ? 'linear-gradient(145deg, #2a1a0a, #1a1005)' :
                         completionResult.isRift ? 'linear-gradient(145deg, #1a1a2a, #0a0a1a)' :
                         'linear-gradient(145deg, #1a2a1a, #0a1a0a)',
              border: `1px solid ${completionResult.bossVictory ? '#D99D2B' : completionResult.isRift ? '#9A7DDC' : '#50C878'}44`,
              borderRadius: 12, padding: 16, zIndex: 100, textAlign: 'center',
              maxWidth: 440, marginLeft: 'auto', marginRight: 'auto'
            }}
          >
            <div style={{ fontSize: 24, marginBottom: 8 }}>
              {completionResult.bossVictory ? '🏆' : completionResult.isRift ? '🌀' : '⚔️'}
            </div>
            <div style={{ fontSize: 16, fontWeight: 600, color: '#E0E0E0', marginBottom: 4 }}>
              {completionResult.bossVictory ? 'Boss Defeated!' : completionResult.isRift ? 'Rift Complete!' : 'Quest Complete!'}
            </div>
            <div style={{ fontSize: 14, color: '#4BB2F9' }}>
              +{completionResult.xp} XP • +{completionResult.gold} Gold
              {completionResult.chainCount > 1 && ` • Chain x${completionResult.chainCount}`}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Buffs & Debuffs */}
      {(buffs.length > 0 || debuffs.length > 0) && (
        <div style={{ display: 'flex', gap: 8, marginBottom: 20, overflowX: 'auto', paddingBottom: 4 }}>
          {buffs.map((buff, i) => (
            <Badge key={i} color="#50C878">{buff.icon} {buff.name}</Badge>
          ))}
          {debuffs.map((debuff, i) => (
            <Badge key={i} color="#E05E5E">{debuff.icon} {debuff.name}</Badge>
          ))}
        </div>
      )}

      {/* Active Quest */}
      {activeQuest && (
        <ActiveQuestPanel 
          quest={activeQuest}
          timeRemaining={questTimer}
          onComplete={handleCompleteQuest}
          onCancel={cancelQuest}
        />
      )}

      {/* Rift Progress */}
      <Card style={{ marginBottom: 20, background: 'linear-gradient(145deg, #1a1a2a 0%, #14141f 100%)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 12, color: '#9A7DDC', textTransform: 'uppercase', letterSpacing: 1 }}>
              Rift Portal
            </div>
            <div style={{ fontSize: 14, color: '#E0E0E0', marginTop: 4 }}>
              {riftProgress >= 3 ? 'Ready to open!' : `Chain ${3 - riftProgress} more quests`}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {[1, 2, 3].map(i => (
              <motion.div 
                key={i} 
                animate={i <= riftProgress ? { scale: [1, 1.2, 1] } : {}}
                transition={{ repeat: i <= riftProgress ? Infinity : 0, duration: 2, delay: i * 0.2 }}
                style={{
                  width: 12, height: 12, borderRadius: '50%',
                  background: i <= riftProgress ? '#9A7DDC' : 'rgba(154, 125, 220, 0.2)',
                  boxShadow: i <= riftProgress ? '0 0 10px #9A7DDC' : 'none',
                }}
              />
            ))}
          </div>
        </div>
        {riftProgress >= 3 && (
          <Button 
            onClick={() => { startRift(); setShowRift(true) }}
            variant="primary"
            style={{ width: '100%', marginTop: 12, background: 'linear-gradient(145deg, #9A7DDC, #7a5dbc)' }}
            icon={Zap}
          >
            Enter Rift
          </Button>
        )}
      </Card>

      {/* Today's Quests */}
      <div style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h2 style={{ fontSize: 14, fontWeight: 600, color: '#A0A0A0', textTransform: 'uppercase', letterSpacing: 2, margin: 0 }}>
            Today's Quests
          </h2>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowAddModal(true)}
            style={{
              width: 32, height: 32, borderRadius: '50%',
              background: 'linear-gradient(145deg, #4BB2F9, #2a8fd4)',
              border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}
          >
            <Plus size={18} color="#fff" />
          </motion.button>
        </div>
        
        {pendingQuests.length === 0 ? (
          <Card style={{ textAlign: 'center', padding: 32 }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>📋</div>
            <div style={{ color: '#A0A0A0' }}>No quests yet. Add your first quest!</div>
          </Card>
        ) : (
          pendingQuests.map(quest => (
            <QuestCard 
              key={quest.id} 
              quest={quest} 
              onStart={handleStartQuest}
              onDelete={deleteQuest}
              isActive={activeQuest?.id === quest.id}
            />
          ))
        )}
      </div>

      {/* Weekly Boss */}
      <Card style={{ 
        background: 'linear-gradient(145deg, #2a1a1a 0%, #1f1414 100%)',
        border: '1px solid rgba(224, 94, 94, 0.2)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 12, color: '#E05E5E', textTransform: 'uppercase', letterSpacing: 1 }}>
              Weekly Boss
            </div>
            <div style={{ fontSize: 16, color: '#E0E0E0', marginTop: 4, fontFamily: 'var(--font-display)' }}>
              {weeklyBossDefeated ? 'Defeated!' : 'The Procrastinator'}
            </div>
          </div>
          {!weeklyBossDefeated && (
            <Button 
              onClick={() => { startBossBattle('weekly'); setShowBoss(true) }}
              variant="danger"
              icon={Skull}
            >
              Fight
            </Button>
          )}
          {weeklyBossDefeated && (
            <Badge color="#50C878">Victory!</Badge>
          )}
        </div>
      </Card>

      <AddQuestModal 
        isOpen={showAddModal} 
        onClose={() => setShowAddModal(false)} 
        onAdd={addQuest}
      />
    </div>
  )
}

// Character Screen with Skill Trees
const CharacterScreen = () => {
  const { character, unlockSkill } = useGameStore()
  const [selectedTree, setSelectedTree] = useState(null)

  const SKILL_TREES = {
    criticalFocus: {
      name: 'Critical Focus',
      skills: [
        { id: 'keen_eye', name: 'Keen Eye', tier: 1, cost: 1, effect: '+5% XP for Return 4+ tasks' },
        { id: 'priority_surge', name: 'Priority Surge', tier: 2, cost: 2, effect: 'Main quests grant streak bonus' },
        { id: 'impact_mastery', name: 'Impact Mastery', tier: 3, cost: 3, effect: 'Return 5 tasks grant double XP' },
        { id: 'strategic_vision', name: 'Strategic Vision', tier: 4, cost: 4, effect: 'See hidden task affixes' },
        { id: 'apex_predator', name: 'Apex Predator', tier: 5, cost: 5, effect: 'Boss fights deal +50% damage' },
      ]
    },
    impactSurge: {
      name: 'Impact Surge',
      skills: [
        { id: 'quick_strike', name: 'Quick Strike', tier: 1, cost: 1, effect: 'First task of day +20% XP' },
        { id: 'momentum_build', name: 'Momentum Build', tier: 2, cost: 2, effect: 'Chains build 10% faster' },
        { id: 'critical_mass', name: 'Critical Mass', tier: 3, cost: 3, effect: 'Chain x5 triggers rift chance' },
        { id: 'unstoppable', name: 'Unstoppable', tier: 4, cost: 4, effect: 'Chains cannot break on pause' },
        { id: 'cascade', name: 'Cascade', tier: 5, cost: 5, effect: 'Main quest auto-completes 1 micro' },
      ]
    },
    priorityMastery: {
      name: 'Priority Mastery',
      skills: [
        { id: 'triage', name: 'Triage', tier: 1, cost: 1, effect: 'See return scores before start' },
        { id: 'focus_lock', name: 'Focus Lock', tier: 2, cost: 2, effect: 'Active quest cannot be cancelled' },
        { id: 'high_value', name: 'High Value Target', tier: 3, cost: 3, effect: '+10 gold per Return 4+ task' },
        { id: 'execution', name: 'Execution', tier: 4, cost: 4, effect: 'Overdue high-value = no penalty' },
        { id: 'dominion', name: 'Dominion', tier: 5, cost: 5, effect: 'Control which affixes spawn' },
      ]
    }
  }

  if (selectedTree) {
    const tree = SKILL_TREES[selectedTree]
    return (
      <div style={{ padding: '20px 20px 100px' }}>
        <motion.button
          whileHover={{ x: -5 }}
          onClick={() => setSelectedTree(null)}
          style={{
            background: 'none', border: 'none', color: '#4BB2F9',
            fontSize: 14, cursor: 'pointer', marginBottom: 20,
            display: 'flex', alignItems: 'center', gap: 8
          }}
        >
          ← Back to Character
        </motion.button>

        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 24, marginBottom: 8 }}>{tree.name}</h1>
        <div style={{ fontSize: 14, color: '#D99D2B', marginBottom: 24 }}>
          {character.skillPoints} Skill Points Available
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {tree.skills.map((skill, index) => {
            const isUnlocked = character.unlockedSkills.includes(skill.id)
            const prevUnlocked = index === 0 || character.unlockedSkills.includes(tree.skills[index - 1].id)
            const canUnlock = !isUnlocked && prevUnlocked && character.skillPoints >= skill.cost

            return (
              <Card 
                key={skill.id}
                glow={isUnlocked}
                glowColor="#50C878"
                style={{ opacity: prevUnlocked ? 1 : 0.5 }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                      {isUnlocked ? <Unlock size={16} color="#50C878" /> : <Lock size={16} color="#666" />}
                      <h3 style={{ 
                        fontFamily: 'var(--font-display)', 
                        fontSize: 16, 
                        margin: 0,
                        color: isUnlocked ? '#50C878' : '#E0E0E0'
                      }}>
                        {skill.name}
                      </h3>
                    </div>
                    <p style={{ fontSize: 13, color: '#A0A0A0', margin: 0 }}>{skill.effect}</p>
                  </div>
                  {!isUnlocked && (
                    <Button
                      onClick={() => unlockSkill(skill.id)}
                      disabled={!canUnlock}
                      variant={canUnlock ? 'success' : 'secondary'}
                      style={{ fontSize: 12, padding: '8px 16px' }}
                    >
                      {skill.cost} pts
                    </Button>
                  )}
                  {isUnlocked && <Badge color="#50C878">Unlocked</Badge>}
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div style={{ padding: '20px 20px 100px' }}>
      {/* Character Header */}
      <div style={{ textAlign: 'center', marginBottom: 30 }}>
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ repeat: Infinity, duration: 3 }}
          style={{
            width: 100, height: 100, borderRadius: '50%',
            background: 'linear-gradient(145deg, #2a2a2a, #1a1a1a)',
            border: '3px solid #4BB2F9',
            boxShadow: '0 0 30px rgba(75, 178, 249, 0.4)',
            margin: '0 auto 16px',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40
          }}
        >
          {character.class === 'strategist' ? '⚔️' : 
           character.class === 'builder' ? '🔨' : 
           character.class === 'executor' ? '🎯' : '🛡️'}
        </motion.div>
        <h1 style={{ fontSize: 28, fontFamily: 'var(--font-display)', margin: 0 }}>{character.name}</h1>
        <div style={{ fontSize: 16, color: '#4BB2F9', marginTop: 8, textTransform: 'capitalize' }}>
          Level {character.level} {character.class}
        </div>
        {character.paragon > 0 && <Badge color="#D99D2B" style={{ marginTop: 8 }}>Paragon {character.paragon}</Badge>}
        {character.ascensions > 0 && <Badge color="#FF716B" style={{ marginTop: 8, marginLeft: 8 }}>Ascension {character.ascensions}</Badge>}
      </div>

      {/* XP Progress */}
      <Card style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ fontSize: 14, color: '#E0E0E0' }}>Experience</span>
          <span style={{ fontSize: 14, color: '#4BB2F9' }}>
            {((character.xp / character.xpToNext) * 100).toFixed(1)}%
          </span>
        </div>
        <ProgressBar value={character.xp} max={character.xpToNext} color="#4BB2F9" height={8} showLabel />
      </Card>

      {/* Skill Points */}
      {character.skillPoints > 0 && (
        <Card style={{ marginBottom: 20, background: 'linear-gradient(145deg, #1a2a1a, #0f1f0f)', border: '1px solid rgba(80, 200, 120, 0.3)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 12, color: '#50C878', textTransform: 'uppercase' }}>Skill Points Available</div>
              <div style={{ fontSize: 24, fontWeight: 700, color: '#E0E0E0' }}>{character.skillPoints}</div>
            </div>
            <Star size={32} color="#50C878" />
          </div>
        </Card>
      )}

      {/* Attributes */}
      <h2 style={{ fontSize: 14, fontWeight: 600, color: '#A0A0A0', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 12 }}>
        Attributes
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, marginBottom: 24 }}>
        {Object.entries(character.attributes).map(([attr, value]) => (
          <Card key={attr} style={{ padding: 14 }}>
            <div style={{ fontSize: 12, color: '#A0A0A0', textTransform: 'capitalize', marginBottom: 4 }}>{attr}</div>
            <div style={{ fontSize: 24, fontWeight: 700, fontFamily: 'monospace' }}>{value}</div>
          </Card>
        ))}
      </div>

      {/* Skill Trees */}
      <h2 style={{ fontSize: 14, fontWeight: 600, color: '#A0A0A0', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 12 }}>
        Skill Trees
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {Object.entries(SKILL_TREES).map(([key, tree]) => {
          const unlockedCount = tree.skills.filter(s => character.unlockedSkills.includes(s.id)).length
          return (
            <Card key={key} onClick={() => setSelectedTree(key)} style={{ cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 16, margin: 0 }}>{tree.name}</h3>
                  <div style={{ fontSize: 12, color: '#A0A0A0', marginTop: 4 }}>
                    {unlockedCount} / {tree.skills.length} unlocked
                  </div>
                </div>
                <ChevronRight size={20} color="#666" />
              </div>
              <ProgressBar value={unlockedCount} max={tree.skills.length} color="#9A7DDC" height={4} />
            </Card>
          )
        })}
      </div>

      {/* Masteries */}
      <h2 style={{ fontSize: 14, fontWeight: 600, color: '#A0A0A0', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 12, marginTop: 24 }}>
        Masteries
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {Object.entries(character.masteries).filter(([_, level]) => level > 0).map(([domain, level]) => (
          <Card key={domain} style={{ padding: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 20 }}>{getCategoryIcon(domain)}</span>
                <span style={{ fontSize: 14, textTransform: 'capitalize' }}>{domain}</span>
              </div>
              <Badge color="#9A7DDC">Mastery {level}</Badge>
            </div>
          </Card>
        ))}
        {Object.values(character.masteries).every(v => v === 0) && (
          <div style={{ textAlign: 'center', color: '#666', padding: 20 }}>
            Complete tasks to gain mastery levels
          </div>
        )}
      </div>
    </div>
  )
}

// World Screen
const WorldScreen = () => {
  const { character, regions, setWorldTier, season } = useGameStore()

  const REGIONS_CONFIG = [
    { id: 'work', name: 'Work Realm', icon: '⚔️', modifier: '+15% Impact XP' },
    { id: 'health', name: 'Health Realm', icon: '❤️', modifier: 'Streak bonuses doubled' },
    { id: 'home', name: 'Home Realm', icon: '🏠', modifier: 'Micro quests +5 XP' },
    { id: 'admin', name: 'Admin Realm', icon: '📜', modifier: 'Planning buffs extended' },
    { id: 'learning', name: 'Learning Realm', icon: '📚', modifier: '+20% Mastery gains' },
    { id: 'finance', name: 'Finance Realm', icon: '💰', modifier: 'Gold drops +25%' },
    { id: 'kids', name: 'Kids Realm', icon: '👶', modifier: 'Family buffs stack' },
  ]

  const tiers = ['normal', 'nightmare', 'hell', 'inferno', 'torment_1', 'torment_2', 'torment_3']
  const tierColors = {
    normal: '#50C878', nightmare: '#4BB2F9', hell: '#9A7DDC',
    inferno: '#D99D2B', torment_1: '#E05E5E', torment_2: '#E05E5E', torment_3: '#E05E5E'
  }

  return (
    <div style={{ padding: '20px 20px 100px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontFamily: 'var(--font-display)', margin: 0 }}>World Map</h1>
        <Badge color={tierColors[character.worldTier]} style={{ textTransform: 'capitalize' }}>
          {character.worldTier.replace('_', ' ')}
        </Badge>
      </div>

      {/* Season Banner */}
      <Card style={{ 
        marginBottom: 24,
        background: 'linear-gradient(145deg, #1a1f2a 0%, #141820 100%)',
        border: '1px solid rgba(75, 178, 249, 0.2)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 12, color: '#4BB2F9', textTransform: 'uppercase', letterSpacing: 1 }}>
              Season {season.number}: {season.name}
            </div>
            <div style={{ fontSize: 14, color: '#E0E0E0', marginTop: 4 }}>{season.modifier}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 12, color: '#A0A0A0' }}>Ends in</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: '#4BB2F9' }}>{season.daysRemaining} days</div>
          </div>
        </div>
      </Card>

      {/* Regions */}
      <h2 style={{ fontSize: 14, fontWeight: 600, color: '#A0A0A0', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 12 }}>
        Realms
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
        {REGIONS_CONFIG.map(config => {
          const region = regions[config.id] || { level: 1, xp: 0, xpToNext: 100 }
          return (
            <Card key={config.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: 28 }}>{config.icon}</span>
                  <div>
                    <h3 style={{ fontSize: 16, fontFamily: 'var(--font-display)', margin: 0 }}>{config.name}</h3>
                    <div style={{ fontSize: 12, color: '#A0A0A0', marginTop: 2 }}>{config.modifier}</div>
                  </div>
                </div>
                <Badge color="#50C878">Lvl {region.level}</Badge>
              </div>
              <ProgressBar value={region.xp} max={region.xpToNext} color="#50C878" height={6} showLabel />
            </Card>
          )
        })}
      </div>

      {/* World Tier */}
      <Card>
        <h3 style={{ fontSize: 14, fontWeight: 600, color: '#A0A0A0', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 12 }}>
          World Tier
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
          {tiers.slice(0, 4).map(tier => (
            <Button
              key={tier}
              onClick={() => setWorldTier(tier)}
              variant={character.worldTier === tier ? 'gold' : 'secondary'}
              style={{ fontSize: 12, padding: '10px 16px', textTransform: 'capitalize' }}
            >
              {tier.replace('_', ' ')}
            </Button>
          ))}
        </div>
        {character.level >= 50 && (
          <>
            <div style={{ fontSize: 12, color: '#E05E5E', marginTop: 16, marginBottom: 8, textTransform: 'uppercase' }}>
              Torment Tiers
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
              {tiers.slice(4).map(tier => (
                <Button
                  key={tier}
                  onClick={() => setWorldTier(tier)}
                  variant={character.worldTier === tier ? 'danger' : 'secondary'}
                  style={{ fontSize: 11, padding: '8px 12px' }}
                >
                  T{tier.split('_')[1]}
                </Button>
              ))}
            </div>
          </>
        )}
      </Card>
    </div>
  )
}

// Inventory Screen
const InventoryScreen = () => {
  const { character, inventory, equipItem, unequipItem, salvageItem } = useGameStore()
  const [selectedItem, setSelectedItem] = useState(null)

  const equipped = inventory.filter(i => i.equipped)
  const backpack = inventory.filter(i => !i.equipped)
  const slots = ['helm', 'chest', 'weapon', 'ring', 'amulet', 'trinket']

  return (
    <div style={{ padding: '20px 20px 100px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontFamily: 'var(--font-display)', margin: 0 }}>Inventory</h1>
        <div style={{ fontSize: 18, fontWeight: 700, color: '#D99D2B', display: 'flex', alignItems: 'center', gap: 6 }}>
          💰 {character.gold.toLocaleString()}
        </div>
      </div>

      {/* Equipped Gear */}
      <h2 style={{ fontSize: 14, fontWeight: 600, color: '#A0A0A0', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 12 }}>
        Equipped Gear
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 24 }}>
        {slots.map(slot => {
          const item = equipped.find(i => i.slot === slot)
          return (
            <Card 
              key={slot}
              onClick={() => item && setSelectedItem(item)}
              glow={!!item}
              glowColor={item ? getRarityColor(item.rarity) : '#333'}
              style={{ 
                padding: 12, textAlign: 'center',
                borderLeft: item ? `3px solid ${getRarityColor(item.rarity)}` : '3px solid #333',
                minHeight: 80
              }}
            >
              <div style={{ fontSize: 10, color: '#666', textTransform: 'uppercase', marginBottom: 4 }}>{slot}</div>
              {item ? (
                <div style={{ fontSize: 12, color: getRarityColor(item.rarity), fontWeight: 600, lineHeight: 1.3 }}>
                  {item.name}
                </div>
              ) : (
                <div style={{ fontSize: 20, opacity: 0.3 }}>—</div>
              )}
            </Card>
          )
        })}
      </div>

      {/* Backpack */}
      <h2 style={{ fontSize: 14, fontWeight: 600, color: '#A0A0A0', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 12 }}>
        Backpack ({backpack.length})
      </h2>
      {backpack.length === 0 ? (
        <Card style={{ textAlign: 'center', padding: 32 }}>
          <div style={{ fontSize: 48, marginBottom: 12, opacity: 0.5 }}>🎒</div>
          <div style={{ color: '#666' }}>Your backpack is empty</div>
        </Card>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {backpack.map(item => (
            <Card 
              key={item.id}
              onClick={() => setSelectedItem(item)}
              style={{ borderLeft: `3px solid ${getRarityColor(item.rarity)}`, cursor: 'pointer' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: 14, color: getRarityColor(item.rarity), fontWeight: 600 }}>{item.name}</div>
                  <div style={{ fontSize: 12, color: '#A0A0A0', marginTop: 4 }}>{item.effect}</div>
                </div>
                <Badge color={getRarityColor(item.rarity)} style={{ textTransform: 'capitalize' }}>{item.rarity}</Badge>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Item Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
              background: 'rgba(0,0,0,0.85)', display: 'flex', alignItems: 'center',
              justifyContent: 'center', zIndex: 200, padding: 20
            }}
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={e => e.stopPropagation()}
              style={{
                background: '#1a1a1a', borderRadius: 16, padding: 24,
                maxWidth: 340, width: '100%',
                borderTop: `4px solid ${getRarityColor(selectedItem.rarity)}`
              }}
            >
              <div style={{ textAlign: 'center', marginBottom: 16 }}>
                <Badge color={getRarityColor(selectedItem.rarity)} style={{ marginBottom: 12, textTransform: 'capitalize' }}>
                  {selectedItem.rarity}
                </Badge>
                <h2 style={{ 
                  fontSize: 22, fontFamily: 'var(--font-display)',
                  color: getRarityColor(selectedItem.rarity), margin: 0
                }}>
                  {selectedItem.name}
                </h2>
                <div style={{ fontSize: 12, color: '#A0A0A0', marginTop: 8, textTransform: 'uppercase' }}>
                  {selectedItem.slot}
                </div>
              </div>

              <Card style={{ background: '#0a0a0a', marginBottom: 16 }}>
                <div style={{ fontSize: 14, color: '#50C878', textAlign: 'center' }}>{selectedItem.effect}</div>
              </Card>

              <div style={{ display: 'flex', gap: 10 }}>
                <Button
                  onClick={() => {
                    selectedItem.equipped ? unequipItem(selectedItem.id) : equipItem(selectedItem.id)
                    setSelectedItem(null)
                  }}
                  variant={selectedItem.equipped ? 'secondary' : 'primary'}
                  style={{ flex: 1 }}
                >
                  {selectedItem.equipped ? 'Unequip' : 'Equip'}
                </Button>
                {!selectedItem.equipped && (
                  <Button
                    onClick={() => {
                      salvageItem(selectedItem.id)
                      setSelectedItem(null)
                    }}
                    variant="danger"
                    style={{ flex: 1 }}
                  >
                    Salvage
                  </Button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// Stats Screen
const StatsScreen = () => {
  const { character, stats, quests } = useGameStore()
  const [activeTab, setActiveTab] = useState('overview')

  const completedQuests = quests.filter(q => q.status === 'completed')
  const todayQuests = completedQuests.filter(q => {
    const completed = new Date(q.completedAt)
    const today = new Date()
    return completed.toDateString() === today.toDateString()
  })

  return (
    <div style={{ padding: '20px 20px 100px' }}>
      <h1 style={{ fontSize: 24, fontFamily: 'var(--font-display)', marginBottom: 24 }}>Stats & Insights</h1>

      {/* Tab Selector */}
      <div style={{ display: 'flex', gap: 0, marginBottom: 24, background: '#1a1a1a', borderRadius: 8, padding: 4 }}>
        {['overview', 'history', 'records'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              flex: 1, padding: '10px 16px',
              background: activeTab === tab ? '#2a2a2a' : 'transparent',
              border: 'none', borderRadius: 6,
              color: activeTab === tab ? '#E0E0E0' : '#A0A0A0',
              fontSize: 13, fontWeight: 600, cursor: 'pointer', textTransform: 'capitalize'
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <>
          {/* Summary Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, marginBottom: 24 }}>
            <Card style={{ textAlign: 'center' }}>
              <Target size={24} color="#4BB2F9" style={{ marginBottom: 8 }} />
              <div style={{ fontSize: 32, fontWeight: 700, color: '#4BB2F9' }}>{todayQuests.length}</div>
              <div style={{ fontSize: 12, color: '#A0A0A0' }}>Today's Quests</div>
            </Card>
            <Card style={{ textAlign: 'center' }}>
              <Flame size={24} color="#50C878" style={{ marginBottom: 8 }} />
              <div style={{ fontSize: 32, fontWeight: 700, color: '#50C878' }}>{character.streak}</div>
              <div style={{ fontSize: 12, color: '#A0A0A0' }}>Day Streak</div>
            </Card>
            <Card style={{ textAlign: 'center' }}>
              <TrendingUp size={24} color="#D99D2B" style={{ marginBottom: 8 }} />
              <div style={{ fontSize: 32, fontWeight: 700, color: '#D99D2B' }}>{stats.totalQuestsCompleted}</div>
              <div style={{ fontSize: 12, color: '#A0A0A0' }}>Total Quests</div>
            </Card>
            <Card style={{ textAlign: 'center' }}>
              <Award size={24} color="#9A7DDC" style={{ marginBottom: 8 }} />
              <div style={{ fontSize: 32, fontWeight: 700, color: '#9A7DDC' }}>{stats.bossesDefeated}</div>
              <div style={{ fontSize: 12, color: '#A0A0A0' }}>Bosses Defeated</div>
            </Card>
          </div>

          {/* XP & Gold Earned */}
          <h2 style={{ fontSize: 14, fontWeight: 600, color: '#A0A0A0', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 12 }}>
            Lifetime Earnings
          </h2>
          <Card style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-around' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 24, fontWeight: 700, color: '#4BB2F9' }}>
                  {stats.totalXPEarned.toLocaleString()}
                </div>
                <div style={{ fontSize: 12, color: '#A0A0A0' }}>Total XP</div>
              </div>
              <div style={{ width: 1, background: '#333' }} />
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 24, fontWeight: 700, color: '#D99D2B' }}>
                  {stats.totalGoldEarned.toLocaleString()}
                </div>
                <div style={{ fontSize: 12, color: '#A0A0A0' }}>Total Gold</div>
              </div>
            </div>
          </Card>
        </>
      )}

      {activeTab === 'records' && (
        <>
          <h2 style={{ fontSize: 14, fontWeight: 600, color: '#A0A0A0', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 12 }}>
            Personal Records
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Card>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <Flame size={24} color="#50C878" />
                  <span>Highest Streak</span>
                </div>
                <span style={{ fontSize: 20, fontWeight: 700, color: '#50C878' }}>{stats.highestStreak} days</span>
              </div>
            </Card>
            <Card>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <Zap size={24} color="#9A7DDC" />
                  <span>Rifts Completed</span>
                </div>
                <span style={{ fontSize: 20, fontWeight: 700, color: '#9A7DDC' }}>{stats.riftsCompleted}</span>
              </div>
            </Card>
            <Card>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <Trophy size={24} color="#D99D2B" />
                  <span>Highest Rift Score</span>
                </div>
                <span style={{ fontSize: 20, fontWeight: 700, color: '#D99D2B' }}>{stats.highestRiftScore}</span>
              </div>
            </Card>
            <Card>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <Skull size={24} color="#E05E5E" />
                  <span>Bosses Defeated</span>
                </div>
                <span style={{ fontSize: 20, fontWeight: 700, color: '#E05E5E' }}>{stats.bossesDefeated}</span>
              </div>
            </Card>
          </div>
        </>
      )}

      {activeTab === 'history' && (
        <>
          <h2 style={{ fontSize: 14, fontWeight: 600, color: '#A0A0A0', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 12 }}>
            Recent Completions
          </h2>
          {completedQuests.length === 0 ? (
            <Card style={{ textAlign: 'center', padding: 32 }}>
              <div style={{ fontSize: 48, marginBottom: 12, opacity: 0.5 }}>📜</div>
              <div style={{ color: '#666' }}>No completed quests yet</div>
            </Card>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {completedQuests.slice(0, 10).map(quest => (
                <Card key={quest.id} style={{ padding: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ fontSize: 20 }}>{getCategoryIcon(quest.category)}</span>
                      <div>
                        <div style={{ fontSize: 14, color: '#E0E0E0' }}>{quest.title}</div>
                        <div style={{ fontSize: 11, color: '#666' }}>
                          {new Date(quest.completedAt).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    <Badge color="#50C878">+{quest.xp || quest.duration * 5} XP</Badge>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}

// Main App Component
export default function RPGTaskManager() {
  const [activeScreen, setActiveScreen] = useState('home')
  const { cleanupExpiredEffects } = useGameStore()

  // Cleanup expired buffs/debuffs periodically
  useEffect(() => {
    const interval = setInterval(cleanupExpiredEffects, 60000)
    return () => clearInterval(interval)
  }, [cleanupExpiredEffects])

  const renderScreen = () => {
    switch (activeScreen) {
      case 'home': return <HomeScreen />
      case 'character': return <CharacterScreen />
      case 'world': return <WorldScreen />
      case 'inventory': return <InventoryScreen />
      case 'stats': return <StatsScreen />
      default: return <HomeScreen />
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#121212' }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={activeScreen}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
      <NavBar active={activeScreen} setActive={setActiveScreen} />
    </div>
  )
}
